import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div>
        <h1>Find a cozy place to land.</h1>
        <p>
          Browse our listings to find your next home. Whether you're a landlord
          looking to rent out your property or a tenant searching for the
          perfect space, Shroomstead has you covered.
        </p>
        <div>
          <div>
            <span>Address</span>
            <input type="text" id="address" />
          </div>
          <div>
            <span>type</span>
            <select id="type">
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="condo">Condo</option>
            </select>
          </div>
          <div>
            <span>price range</span>
            <input type="text" id="price-range" />
          </div>
          <button>Search</button>
        </div>
      </div>
      <ul>
        <li></li>
      </ul>
    </div>
  );
}
