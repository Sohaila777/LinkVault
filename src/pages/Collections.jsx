import { useParams } from "react-router-dom";
export default function Collections() {
  const { id } = useParams();
  return (
    <div>
      <h1>{id}</h1>
    </div>
  );
}
