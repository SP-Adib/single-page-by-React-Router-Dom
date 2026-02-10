import { Link, useParams, useSearchParams } from "react-router-dom";

const posts = [
  {
    postId: 1,
    title: "Title One",
    body: "Body One",
  },
  {
    postId: 2,
    title: "Title Two",
    body: "Body Two",
  },
  {
    postId: 3,
    title: "Title Three",
    body: "Body Three",
  },
];

function Post() {
  const { id } = useParams();
  const { postId, title, body } = posts.find((p) => p.postId === Number(id));
  const [searchParams, setSearchParams] = useSearchParams();
  console.log(searchParams.get("name"));

  return (
    <div>
      <h1>Single Post</h1>
      <p>Post Id: {postId}</p>
      <p>{title}</p>
      <p>{body}</p>
      <button onClick={() => setSearchParams({ name: "Adib" })}>heeeey</button>
      <Link to="/posts">Go To Post</Link>
    </div>
  );
}

export default Post;
