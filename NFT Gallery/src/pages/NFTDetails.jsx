// src/pages/NFTDetails.jsx

import { useParams, Link } from "react-router-dom";
import nftData from "../data/nftData";

function NFTDetails() {
  const { id } = useParams();

  const nft = nftData.find((item) => item.id === Number(id));

  return (
    <div className="details-page">
      <Link to="/" className="back-btn">
        ← Back
      </Link>

      <div className="details-container">
        <img src={nft.image} alt={nft.name} />

        <div className="details-content">
          <h1>{nft.name}</h1>

          <p>
            <strong>Artist:</strong> {nft.artist}
          </p>

          <p>
            <strong>Price:</strong> {nft.price} ETH
          </p>

          <p>
            <strong>Category:</strong> {nft.category}
          </p>

          <p>{nft.description}</p>
        </div>
      </div>
    </div>
  );
}

export default NFTDetails;
