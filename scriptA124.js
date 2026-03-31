const COMMISSION = 30;

// Worker Database
const workers = [

  /* ================= NARELA ================= */
  { name: "Raju", skill: "Labourer", rating: 4.1, price: 450, area: "Narela" },
  { name: "Pintu", skill: "Labourer", rating: 3.8, price: 420, area: "Narela" },
  { name: "Mukesh", skill: "Labourer", rating: 4.4, price: 480, area: "Narela" },

  { name: "Ramesh", skill: "Plumber", rating: 4.5, price: 500, area: "Narela" },
  { name: "Sunil", skill: "Electrician", rating: 4.2, price: 490, area: "Narela" },
  { name: "Amit", skill: "Carpenter", rating: 4.6, price: 520, area: "Narela" },
  { name: "Imran", skill: "Painter", rating: 4.3, price: 510, area: "Narela" },
  { name: "Vijay", skill: "Truck Driver", rating: 0, price: 200, area: "Narela" },


  /* ================= BORGADH ================= */
  { name: "Kallu", skill: "Labourer", rating: 3.9, price: 440, area: "Borgadh" },
  { name: "Sonu", skill: "Labourer", rating: 4.2, price: 470, area: "Borgadh" },
  { name: "Deepak", skill: "Labourer", rating: 4.0, price: 460, area: "Borgadh" },

  { name: "Suresh", skill: "Plumber", rating: 4.3, price: 200, area: "Borgadh" },
  { name: "Rakesh", skill: "Electrician", rating: 4.1, price: 200, area: "Borgadh" },
  { name: "Karan", skill: "Carpenter", rating: 4.4, price: 500, area: "Borgadh" },
  { name: "Salman", skill: "Painter", rating: 4.0, price: 570, area: "Borgadh" },
  { name: "Aakash", skill: "Truck Driver", rating: 4.1, price: 300, area: "Borgadh" },


  /* ================= SONIPAT ================= */
  { name: "Rohit", skill: "Labourer", rating: 4.3, price: 470, area: "Sonipat" },
  { name: "Bittu", skill: "Labourer", rating: 3.7, price: 430, area: "Sonipat" },
  { name: "Manoj", skill: "Labourer", rating: 4.1, price: 460, area: "Sonipat" },

  { name: "Anil", skill: "Plumber", rating: 4.4, price: 510, area: "Sonipat" },
  { name: "Dinesh", skill: "Electrician", rating: 4.5, price: 530, area: "Sonipat" },
  { name: "Ravi", skill: "Carpenter", rating: 4.2, price: 500, area: "Sonipat" },
  { name: "Rahul", skill: "Painter", rating: 4.1, price: 480, area: "Sonipat" },
  { name: "Monty", skill: "Truck Driver", rating: 3.9, price: 320, area: "Sonipat" },


  /* ================= KUNDALI ================= */
  { name: "Sanjay", skill: "Labourer", rating: 4.0, price: 450, area: "Kundali" },
  { name: "Lalit", skill: "Labourer", rating: 3.6, price: 420, area: "Kundali" },
  { name: "Arjun", skill: "Labourer", rating: 4.2, price: 470, area: "Kundali" },

  { name: "Pawan", skill: "Plumber", rating: 4.3, price: 500, area: "Kundali" },
  { name: "Mahesh", skill: "Electrician", rating: 4.0, price: 480, area: "Kundali" },
  { name: "Nitin", skill: "Carpenter", rating: 4.1, price: 495, area: "Kundali" },
  { name: "Faizan", skill: "Painter", rating: 4.4, price: 520, area: "Kundali" },
  { name: "Guddu", skill: "Truck Driver", rating: 3.8, price: 290, area: "Kundali" },


  /* ================= BAWANA ================= */
  { name: "Chotu", skill: "Labourer", rating: 3.9, price: 440, area: "Bawana" },
  { name: "Bablu", skill: "Labourer", rating: 4.1, price: 460, area: "Bawana" },
  { name: "Rinku", skill: "Labourer", rating: 4.3, price: 480, area: "Bawana" },

  { name: "Naresh", skill: "Plumber", rating: 4.2, price: 500, area: "Bawana" },
  { name: "Sohan", skill: "Electrician", rating: 4.1, price: 490, area: "Bawana" },
  { name: "Yogesh", skill: "Carpenter", rating: 4.3, price: 510, area: "Bawana" },
  { name: "Wasim", skill: "Painter", rating: 4.0, price: 480, area: "Bawana" },
  { name: "Raju Singh", skill: "Truck Driver", rating: 4.0, price: 310, area: "Bawana" }

];


function findWorkers() {
  const service = document.getElementById("service").value;
  const area = document.getElementById("area").value;
  const resultsDiv = document.getElementById("results");

  if (!service || !area) {
    alert("Please select both service and area.");
    return;
  }

  // 1. Filter
  let filtered = workers.filter(w => w.skill === service && w.area === area);

  if (filtered.length === 0) {
    resultsDiv.innerHTML = "<h3>No workers found in this area.</h3>";
    return;
  }

  // 2. Sort by Rating (High to Low)
  filtered.sort((a, b) => b.rating - a.rating);

  // 3. Render Results
  resultsDiv.innerHTML = `<h3>${service} in ${area}</h3>`;
  
  const avgPrice = filtered.reduce((sum, w) => sum + w.price, 0) / filtered.length;

  filtered.forEach((w, index) => {
    const total = w.price + COMMISSION;
    const isAvailable = Math.random() > 0.15; // 85% chance of being available

    let priceTag = w.price < avgPrice ? "🟢 Budget Friendly" : (w.price > avgPrice ? "🔴 Premium" : "🟡 Fair Price");

    resultsDiv.innerHTML += `
      <div class="worker">
        ${index === 0 ? '<div class="badge">Top Rated</div>' : ''}
        <b>${w.name}</b><br>
        Rating: ⭐ ${w.rating}<br>
        Status: <span class="status-dot" style="color:${isAvailable ? 'green' : 'red'}">${isAvailable ? 'Available' : 'Busy'}</span><br>
        <small>${priceTag}</small>
        <p class="price">Total: ₹${total}</p>
        <button onclick="bookWorker('${w.name}')" ${!isAvailable ? 'disabled' : ''}>
          ${isAvailable ? 'Book Now' : 'Currently Busy'}
        </button>
      </div>
    `;
  });
}

function bookWorker(name) {
  const phone = prompt("Please enter your phone number to book " + name + ":");
  if (phone) {
    alert("Success! " + name + " has been booked. We will contact you at " + phone);
  }
}