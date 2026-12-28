import configService from "../appwrite/config.service.js";
import { Link } from "react-router";

function PostCard({ $id, title, featuredImage }) {
  return (
    <Link to={`/post/${$id}`}>
      <div className="post_card">
        <div className="cardImage">
          {featuredImage && (
            <img
              src={configService.getFilePreview(featuredImage)}
              alt={title}
            />
          )}
        </div>
        <div className="cardTitle">
          <h2>{title}</h2>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;
