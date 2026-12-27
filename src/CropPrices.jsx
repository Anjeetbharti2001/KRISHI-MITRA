import { useState, useEffect } from 'react';

function CropPrices() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [searchCrop, setSearchCrop] = useState('');
  const [sortOrder, setSortOrder] = useState('default');
  const [selectedCompareCrop, setSelectedCompareCrop] = useState('');


  const districts = [
  'All',
  ...new Set(crops.map(crop => crop.district))
];

const availableCrops = [
  ...new Set(crops.map(crop => crop.commodity))
];
  useEffect(() => {
    async function fetchPrices() {
      try {
        const response = await fetch(
          'https://krishi-mitra-backend-qu51.onrender.com/mandi-prices'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch mandi prices');
        }

        const result = await response.json();
        setCrops(result.data || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPrices();
  }, []);


const filteredCrops = crops.filter((crop) => {
  const matchesDistrict =
    selectedDistrict === 'All' ||
    crop.district === selectedDistrict;

  const matchesCrop =
    (crop.commodity || '')
      .toLowerCase()
      .includes(searchCrop.toLowerCase());

  return matchesDistrict && matchesCrop;
});
const sortedCrops = [...filteredCrops];

const comparisonCrops = selectedCompareCrop
  ? sortedCrops.filter(
      crop => crop.commodity === selectedCompareCrop
    )
  : [];

  const bestMarketPrice = comparisonCrops.length > 0
  ? Math.max(
      ...comparisonCrops.map(crop => Number(crop.modal_price))
    )
  : null;

  const lowestMarketPrice = comparisonCrops.length > 0
  ? Math.min(
      ...comparisonCrops.map(crop => Number(crop.modal_price))
    )
  : null;

const priceDifference = comparisonCrops.length > 0
  ? bestMarketPrice - lowestMarketPrice
  : 0;

if (sortOrder === 'low-to-high') {
  sortedCrops.sort(
    (a, b) => Number(a.modal_price) - Number(b.modal_price)
  );
}

if (sortOrder === 'high-to-low') {
  sortedCrops.sort(
    (a, b) => Number(b.modal_price) - Number(a.modal_price)
  );
}
const lowestPrice = sortedCrops.length > 0
  ? Math.min(...sortedCrops.map(crop => Number(crop.modal_price)))
  : null;

const highestPrice = sortedCrops.length > 0
  ? Math.max(...sortedCrops.map(crop => Number(crop.modal_price)))
  : null;
  const bestMarket = comparisonCrops.find(
  crop => Number(crop.modal_price) === bestMarketPrice
);

  if (loading) {
    return <p>Loading mandi prices...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="crop-prices">
      <h2>🌾 Live Odisha Mandi Prices</h2>
      
      <div className="district-filter">
  <label>Select District: </label>

  <select
    value={selectedDistrict}
    onChange={(e) => setSelectedDistrict(e.target.value)}
  >
    {districts.map((district, index) => (
      <option key={index} value={district}>
        {district}
      </option>
    ))}
  </select>
</div>
<div className="crop-search">

  <input
    type="text"
    placeholder="Search crop name..."
    value={searchCrop}
    onChange={(e) => setSearchCrop(e.target.value)}
  />
</div>
<div className="price-sorting">
  <label>Sort by Price: </label>

  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="default">Default</option>
    <option value="low-to-high">Lowest Price First</option>
    <option value="high-to-low">Highest Price First</option>
  </select>
</div>
   <h2>📊 Mandi Price Comparison</h2>

   <div className="compare-crop-filter">
  <label>Select Crop to Compare: </label>

  <select
    value={selectedCompareCrop}
    onChange={(e) => setSelectedCompareCrop(e.target.value)}
  >
    <option value="">Select Crop</option>

    {availableCrops.map((crop, index) => (
      <option key={index} value={crop}>
        {crop}
      </option>
    ))}
  </select>
</div>
   
   {selectedCompareCrop && (
  <div className="price-difference">
    <h3>📊 Price Difference</h3>
     <p>
        Markets Compared: {comparisonCrops.length}
     </p>
    <p>
      Highest Price: ₹{bestMarketPrice}
    </p>
    <p>
      Lowest Price: ₹{lowestMarketPrice}
    </p>
    <h3>
      Difference: ₹{priceDifference} / Quintal
    </h3>
  </div>
)}
 
 {bestMarket && (
  <div className="best-market-recommendation">
    <h3>🏆 Best Market Recommendation</h3>
    <p><strong>Crop:</strong> {bestMarket.commodity}</p>
    <p><strong>Market:</strong> {bestMarket.market}</p>
    <p><strong>District:</strong> {bestMarket.district}</p>
    <h3>Price: ₹{bestMarket.modal_price} / Quintal</h3>
  </div>
)}

   <div className="comparison-cards">
  {comparisonCrops.map((crop, index) => (
    <div className="comparison-card" key={index}>
      <h3>{crop.commodity}</h3>
     <h2>₹{crop.modal_price} / Quintal</h2>

     {Number(crop.modal_price) === bestMarketPrice && (
  <span className="best-market-price">
    🏆 Best Market Price
  </span>
)}

{Number(crop.modal_price) === lowestPrice && (
  <span className="lowest-price">🏆 Lowest Price</span>
)}

{Number(crop.modal_price) === highestPrice && (
  <span className="highest-price">⭐ Highest Price</span>
)}
      <p><strong>Market:</strong> {crop.market}</p>
      <p><strong>District:</strong> {crop.district}</p>
      <p><strong>Date:</strong> {crop.date}</p>
    </div>
  ))}
</div>
      <div className="crop-list">
      {sortedCrops.map((crop, index) => (
          <div className="crop-box" key={index}>
            <h3>{crop.commodity}</h3>
            <p>₹{crop.modal_price} / Quintal</p>
            <p>Market: {crop.market}</p>
            <p>District: {crop.district}</p>
            <p>Date: {crop.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CropPrices;