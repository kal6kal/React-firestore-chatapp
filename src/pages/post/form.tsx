import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { auth, db } from '../../config/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useNavigate } from 'react-router-dom';

export default function Form() {
  const [user] = useAuthState(auth);
  const navigator = useNavigate();
  const schema = yup.object().shape({
    title: yup.string().required("Title is required"),
    description: yup.string().required("Description is required"),
  });

  const { handleSubmit, register, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const postRef = collection(db, "posts");

  const onSubmit = async (data: any) => {
    await addDoc(postRef, {
      ...data,
      id: user?.uid,
      username: user?.displayName
    });
    navigator("/");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        backgroundColor: "#f0f8ff"
      }}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          padding: "30px",
          width: "350px",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{ textAlign: "center", color: "#1e90ff" }}>
          Create Post
        </h2>

        <input
          type="text"
          placeholder="Title"
          {...register("title")}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        />
        <p style={{ color: "red", fontSize: "14px" }}>
          {errors.title?.message}
        </p>

        <textarea
          placeholder="Description"
          {...register("description")}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            minHeight: "80px"
          }}
        />
        <p style={{ color: "red", fontSize: "14px" }}>
          {errors.description?.message}
        </p>

        <button
          type="submit"
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#1e90ff",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}