import { Post as Ipost } from './Main';
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  deleteDoc,
  doc
} from 'firebase/firestore';
import { db, auth } from '../../config/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useState, useEffect } from 'react';

interface Props {
  post: Ipost;
}

export default function Post(props: Props) {
  const likeRef = collection(db, "likess");
  const [user] = useAuthState(auth);
  const { post } = props;

  const [likes, setLikes] = useState<number>(0);
  const [liked, setLiked] = useState<boolean>(false);
  const [likeDocId, setLikeDocId] = useState<string | null>(null);

  const likesQuery = query(likeRef, where("postid", "==", post.id));

  const getLikes = async () => {
    const data = await getDocs(likesQuery);

    setLikes(data.docs.length);

    const filtered = data.docs.find(
      (doc) => doc.data().userid === user?.uid
    );

    if (filtered) {
      setLiked(true);
      setLikeDocId(filtered.id);
    } else {
      setLiked(false);
      setLikeDocId(null);
    }
  };

  const handleLike = async () => {
    if (!user) return;

    if (liked && likeDocId) {
      // UNLIKE
      await deleteDoc(doc(db, "likess", likeDocId));
      setLikes((prev) => prev - 1);
      setLiked(false);
      setLikeDocId(null);
    } else {
      // LIKE
      const newDoc = await addDoc(likeRef, {
        userid: user.uid,
        postid: post.id
      });

      setLikes((prev) => prev + 1);
      setLiked(true);
      setLikeDocId(newDoc.id);
    }
  };

  useEffect(() => {
    getLikes();
  }, []);

  return (
    <div>
      <h1>{post.title}</h1>
      <h3>{post.description}</h3>
      <p>{post.username}</p>

      <button onClick={handleLike}>
        {liked ? "👎 Unlike" : "👍 Like"}
      </button>

      <p>Likes: {likes}</p>
    </div>
  );
}