// src/components/NFTCard.jsx

import { useNavigate } from "react-router-dom";

function NFTCard({ nft }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/nft/${nft.id}`)}>
      <img src={nft.image} alt={nft.name} />

      <div className="card-content">
        <h3>{nft.name}</h3>

        <p>
          <strong>Artist:</strong> {nft.artist}
        </p>

        <p>
          <strong>Price:</strong> {nft.price} ETH
        </p>

        <span className="category">{nft.category}</span>
      </div>
    </div>
  );
}

export default NFTCard;
