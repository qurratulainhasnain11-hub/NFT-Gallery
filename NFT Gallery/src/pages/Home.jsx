// src/pages/Home.jsx

import { useState } from "react";
import nftData from "../data/nftData";
import NFTCard from "../components/NFTCard";
import Navbar from "../components/Navbar";
import FilterBar from "../components/FilterBar";

function Home() {
  const [nfts, setNfts] = useState(nftData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const sortPrice = () => {
    const sorted = [...nfts].sort((a, b) => a.price - b.price);

    setNfts(sorted);
  };

  const filteredNFTs = nfts.filter((nft) => {
    const matchesSearch = nft.name.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || nft.category === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <Navbar />

      <FilterBar
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sortPrice={sortPrice}
      />

      <div className="grid">
        {filteredNFTs.map((nft) => (
          <NFTCard key={nft.id} nft={nft} />
        ))}
      </div>
    </div>
  );
}

export default Home;
