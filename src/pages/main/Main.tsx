import {auth} from '../../config/firebase';
import {useAuthState} from 'react-firebase-hooks/auth';
import { getDocs,collection } from 'firebase/firestore';
import { db } from '../../config/firebase';
import {useState, useEffect } from 'react';
import Post from './post';

export  interface Post {
    id: string;
    title: string;
    description: string;
    username: string;
}
export default function Main() {
    const postRef = collection(db, "posts");
    const [user] = useAuthState(auth);
    const [postslist,setPostslist] = useState<Post[]| null>(null);
    const getPosts = async () => {
        const data = await getDocs(postRef);
        setPostslist(data.docs.map((doc) => ({...doc.data(), id: doc.id}))as Post[]);

    }
      useEffect(() => {
            getPosts();
        }, []);

    return (
      
        <div>   
       {postslist?.map((post) => (
        <Post post={post}/>
         ))}
      </div>
    );
}