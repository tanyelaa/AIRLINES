// Flight data arrays
const roundTripFlights = [
    {
        id: 1,
        flightNo: "AL 501",
        from: "New York",
        to: "London",
        departDate: "2023-11-15",
        returnDate: "2023-11-22",
        departTime: "08:30",
        returnTime: "14:45",
        price: 650,
        seats: 24,
        duration: "7h 15m",
        terminal: "T4",
        fareType: "Promo Fare"
    },
    {
        id: 2,
        flightNo: "AL 302",
        from: "New York",
        to: "London",
        departDate: "2023-11-15",
        returnDate: "2023-11-22",
        departTime: "15:20",
        returnTime: "21:30",
        price: 720,
        seats: 12,
        duration: "7h 10m",
        terminal: "T4",
        fareType: ""
    },
    {
        id: 3,
        flightNo: "AL 789",
        from: "New York",
        to: "London",
        departDate: "2023-11-15",
        returnDate: "2023-11-22",
        departTime: "20:45",
        returnTime: "09:15",
        price: 580,
        seats: 5,
        duration: "7h 30m",
        terminal: "T7",
        fareType: "Promo Fare"
    }
];

const oneWayFlights = [
    {
        id: 4,
        flightNo: "AL 415",
        from: "New York",
        to: "London",
        departDate: "2023-11-15",
        departTime: "09:15",
        price: 420,
        seats: 18,
        duration: "7h 20m",
        terminal: "T4",
        fareType: "Promo Fare"
    },
    {
        id: 5,
        flightNo: "AL 226",
        from: "New York",
        to: "London",
        departDate: "2023-11-15",
        departTime: "17:30",
        price: 480,
        seats: 8,
        duration: "7h 10m",
        terminal: "T4",
        fareType: ""
    },
    {
        id: 6,
        flightNo: "AL 897",
        from: "New York",
        to: "London",
        departDate: "2023-11-15",
        departTime: "22:10",
        price: 390,
        seats: 3,
        duration: "7h 25m",
        terminal: "T7",
        fareType: "Promo Fare"
    }
];

let selectedFlight = null;
let passengerData = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Show/hide return date based on flight type
    document.querySelectorAll('input[name="flight-type"]').forEach(radio => {
        radio.addEventListener('change', function() {
            document.getElementById('return-date-group').style.display = 
                this.value === 'roundtrip' ? 'block' : 'none';
        });
    });
    
    // Set minimum date for date inputs to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('depart-date').min = today;
    document.getElementById('return-date').min = today;
    
    // Generate passenger forms when entering passenger section
    document.getElementById('continue-to-passenger').addEventListener('click', function() {
        if (!selectedFlight) {
            alert('Please select a flight first.');
            return;
        }
        generatePassengerForms();
        showSection('passenger');
    });
});

// Navigation functions
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Update progress bar
    updateProgressBar(sectionId);
}

function updateProgressBar(sectionId) {
    const steps = document.querySelectorAll('.progress-step');
    
    steps.forEach(step => {
        step.classList.remove('active-step', 'completed-step');
    });
    
    switch(sectionId) {
        case 'home':
            document.getElementById('step1').classList.add('active-step');
            break;
        case 'booking':
            document.getElementById('step1').classList.add('active-step');
            break;
        case 'flight':
            document.getElementById('step1').classList.add('completed-step');
            document.getElementById('step2').classList.add('active-step');
            break;
        case 'passenger':
            document.getElementById('step1').classList.add('completed-step');
            document.getElementById('step2').classList.add('completed-step');
            document.getElementById('step3').classList.add('active-step');
            break;
        case 'summary':
            document.getElementById('step1').classList.add('completed-step');
            document.getElementById('step2').classList.add('completed-step');
            document.getElementById('step3').classList.add('completed-step');
            document.getElementById('step4').classList.add('active-step');
            break;
        case 'success':
            steps.forEach(step => {
                step.classList.add('completed-step');
            });
            break;
    }
}

function searchFlights() {
    // Get form values
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const flightType = document.querySelector('input[name="flight-type"]:checked').value;
    const departDate = document.getElementById('depart-date').value;
    const returnDate = document.getElementById('return-date').value;
    const passengers = document.getElementById('passengers').value;
    
    // Validate form
    if (!from || !to || !departDate || (flightType === 'roundtrip' && !returnDate)) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Filter flights based on search criteria
    let flights = [];
    if (flightType === 'roundtrip') {
        flights = roundTripFlights.filter(flight => 
            flight.from === from && 
            flight.to === to && 
            flight.departDate === departDate &&
            flight.returnDate === returnDate
        );
    } else {
        flights = oneWayFlights.filter(flight => 
            flight.from === from && 
            flight.to === to && 
            flight.departDate === departDate
        );
    }
    
    // Display flights
    displayFlights(flights, flightType);
    
    // Show flight section
    showSection('flight');
}

function displayFlights(flights, flightType) {
    const flightResults = document.getElementById('flight-results');
    flightResults.innerHTML = '';
    
    if (flights.length === 0) {
        flightResults.innerHTML = '<p>No flights found for your search criteria. Please try different dates or destinations.</p>';
        return;
    }
    
    flights.forEach(flight => {
        const flightCard = document.createElement('div');
        flightCard.className = 'flight-card';
        flightCard.dataset.id = flight.id;
        
        let flightContent = '';
        
        if (flightType === 'roundtrip') {
            flightContent = `
                <div class="flight-header">
                    <h3>${flight.from} to ${flight.to}</h3>
                    <div class="flight-price">
                        <div class="price">$${flight.price}</div>
                        <div>per person</div>
                    </div>
                </div>
                
                <div class="flight-info">
                    <div class="flight-details">
                        <div class="flight-time">
                            <div class="time">${flight.departTime}</div>
                            <div>${formatDate(flight.departDate)}</div>
                        </div>
                        
                        <div class="flight-route">
                            <div>${flight.from}</div>
                            <div>→</div>
                            <div>${flight.to}</div>
                        </div>
                        
                        <div class="flight-time">
                            <div class="time">${flight.returnTime}</div>
                            <div>${formatDate(flight.returnDate)}</div>
                        </div>
                    </div>
                </div>
                
                <div class="flight-features">
                    <div class="feature">Flight: ${flight.flightNo}</div>
                    <div class="feature">Duration: ${flight.duration}</div>
                    <div class="feature">Seats: ${flight.seats} available</div>
                    <div class="feature">Terminal: ${flight.terminal}</div>
                    ${flight.fareType ? `<div class="feature">${flight.fareType}</div>` : ''}
                </div>
            `;
        } else {
            flightContent = `
                <div class="flight-header">
                    <h3>${flight.from} to ${flight.to}</h3>
                    <div class="flight-price">
                        <div class="price">$${flight.price}</div>
                        <div>per person</div>
                    </div>
                </div>
                
                <div class="flight-info">
                    <div class="flight-details">
                        <div class="flight-time">
                            <div class="time">${flight.departTime}</div>
                            <div>${formatDate(flight.departDate)}</div>
                        </div>
                        
                        <div class="flight-route">
                            <div>${flight.from}</div>
                            <div>→</div>
                            <div>${flight.to}</div>
                        </div>
                    </div>
                </div>
                
                <div class="flight-features">
                    <div class="feature">Flight: ${flight.flightNo}</div>
                    <div class="feature">Duration: ${flight.duration}</div>
                    <div class="feature">Seats: ${flight.seats} available</div>
                    <div class="feature">Terminal: ${flight.terminal}</div>
                    ${flight.fareType ? `<div class="feature">${flight.fareType}</div>` : ''}
                </div>
            `;
        }
        
        flightContent += `
            <button class="btn" onclick="selectFlight(${flight.id}, '${flightType}')">Select Flight</button>
        `;
        
        flightCard.innerHTML = flightContent;
        flightResults.appendChild(flightCard);
    });
}

function selectFlight(flightId, flightType) {
    // Reset previous selection
    document.querySelectorAll('.flight-card').forEach(card => {
        card.style.border = '1px solid #e1e1e1';
        card.style.backgroundColor = 'white';
    });
    
    // Highlight selected flight
    const selectedCard = document.querySelector(`.flight-card[data-id="${flightId}"]`);
    selectedCard.style.border = '2px solid #1e5799';
    selectedCard.style.backgroundColor = '#f0f5ff';
    
    // Store selected flight
    let flights = flightType === 'roundtrip' ? roundTripFlights : oneWayFlights;
    selectedFlight = flights.find(flight => flight.id === flightId);
    
    // Enable continue button
    document.getElementById('continue-to-passenger').disabled = false;
}

function generatePassengerForms() {
    const passengerCount = document.getElementById('passengers').value;
    const passengerForms = document.getElementById('passenger-forms');
    passengerForms.innerHTML = '';
    
    for (let i = 1; i <= passengerCount; i++) {
        const form = document.createElement('div');
        form.className = 'passenger-form';
        form.innerHTML = `
            <div class="passenger-title">Passenger ${i}</div>
            <div class="form-group">
                <label for="passenger${i}-firstname">First Name</label>
                <input type="text" id="passenger${i}-firstname" required>
            </div>
            <div class="form-group">
                <label for="passenger${i}-lastname">Last Name</label>
                <input type="text" id="passenger${i}-lastname" required>
            </div>
            <div class="form-group">
                <label for="passenger${i}-email">Email</label>
                <input type="email" id="passenger${i}-email" required>
            </div>
            <div class="form-group">
                <label for="passenger${i}-phone">Phone</label>
                <input type="tel" id="passenger${i}-phone" required>
            </div>
            <div class="form-group">
                <label for="passenger${i}-dob">Date of Birth</label>
                <input type="date" id="passenger${i}-dob" required>
            </div>
        `;
        
        passengerForms.appendChild(form);
    }
}

function validatePassengerData() {
    const passengerCount = document.getElementById('passengers').value;
    passengerData = [];
    
    for (let i = 1; i <= passengerCount; i++) {
        const passenger = {
            firstName: document.getElementById(`passenger${i}-firstname`).value,
            lastName: document.getElementById(`passenger${i}-lastname`).value,
            email: document.getElementById(`passenger${i}-email`).value,
            phone: document.getElementById(`passenger${i}-phone`).value,
            dob: document.getElementById(`passenger${i}-dob`).value
        };
        
        // Validate required fields
        if (!passenger.firstName || !passenger.lastName || !passenger.email || !passenger.phone || !passenger.dob) {
            alert(`Please fill in all information for Passenger ${i}`);
            return false;
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(passenger.email)) {
            alert(`Please enter a valid email address for Passenger ${i}`);
            return false;
        }
        
        passengerData.push(passenger);
    }
    
    generateSummary();
    showSection('summary');
    return true;
}

function generateSummary() {
    const summaryContent = document.getElementById('summary-content');
    const flightType = document.querySelector('input[name="flight-type"]:checked').value;
    const passengerCount = document.getElementById('passengers').value;
    
    let flightDetails = '';
    
    if (flightType === 'roundtrip') {
        flightDetails = `
            <div class="summary-item">
                <h3>Flight Information</h3>
                <div class="summary-details">
                    <div>
                        <div class="summary-label">Flight Number</div>
                        <div>${selectedFlight.flightNo}</div>
                    </div>
                    <div>
                        <div class="summary-label">Route</div>
                        <div>${selectedFlight.from} → ${selectedFlight.to}</div>
                    </div>
                    <div>
                        <div class="summary-label">Departure</div>
                        <div>${formatDate(selectedFlight.departDate)} at ${selectedFlight.departTime}</div>
                    </div>
                    <div>
                        <div class="summary-label">Return</div>
                        <div>${formatDate(selectedFlight.returnDate)} at ${selectedFlight.returnTime}</div>
                    </div>
                    <div>
                        <div class="summary-label">Duration</div>
                        <div>${selectedFlight.duration}</div>
                    </div>
                    <div>
                        <div class="summary-label">Terminal</div>
                        <div>${selectedFlight.terminal}</div>
                    </div>
                    <div>
                        <div class="summary-label">Fare Type</div>
                        <div>${selectedFlight.fareType || 'Standard'}</div>
                    </div>
                </div>
            </div>
        `;
    } else {
        flightDetails = `
            <div class="summary-item">
                <h3>Flight Information</h3>
                <div class="summary-details">
                    <div>
                        <div class="summary-label">Flight Number</div>
                        <div>${selectedFlight.flightNo}</div>
                    </div>
                    <div>
                        <div class="summary-label">Route</div>
                        <div>${selectedFlight.from} → ${selectedFlight.to}</div>
                    </div>
                    <div>
                        <div class="summary-label">Departure</div>
                        <div>${formatDate(selectedFlight.departDate)} at ${selectedFlight.departTime}</div>
                    </div>
                    <div>
                        <div class="summary-label">Duration</div>
                        <div>${selectedFlight.duration}</div>
                    </div>
                    <div>
                        <div class="summary-label">Terminal</div>
                        <div>${selectedFlight.terminal}</div>
                    </div>
                    <div>
                        <div class="summary-label">Fare Type</div>
                        <div>${selectedFlight.fareType || 'Standard'}</div>
                    </div>
                </div>
            </div>
        `;
    }
    
    let passengerDetails = '';
    passengerData.forEach((passenger, index) => {
        passengerDetails += `
            <div class="summary-item">
                <h3>Passenger ${index + 1}</h3>
                <div class="summary-details">
                    <div>
                        <div class="summary-label">Name</div>
                        <div>${passenger.firstName} ${passenger.lastName}</div>
                    </div>
                    <div>
                        <div class="summary-label">Email</div>
                        <div>${passenger.email}</div>
                    </div>
                    <div>
                        <div class="summary-label">Phone</div>
                        <div>${passenger.phone}</div>
                    </div>
                    <div>
                        <div class="summary-label">Date of Birth</div>
                        <div>${formatDate(passenger.dob)}</div>
                    </div>
                </div>
            </div>
        `;
    });
    
    const totalPrice = selectedFlight.price * passengerCount;
    
    summaryContent.innerHTML = `
        ${flightDetails}
        ${passengerDetails}
        <div class="summary-item">
            <h3>Payment Summary</h3>
            <div class="summary-details">
                <div>
                    <div class="summary-label">Ticket Price</div>
                    <div>$${selectedFlight.price} x ${passengerCount}</div>
                </div>
                <div>
                    <div class="summary-label">Taxes & Fees</div>
                    <div>$50</div>
                </div>
                <div>
                    <div class="summary-label" style="font-size: 1.2rem; color: #1e5799;">Total Amount</div>
                    <div style="font-size: 1.2rem; color: #1e5799; font-weight: bold;">$${totalPrice + 50}</div>
                </div>
            </div>
        </div>
    `;
}

function confirmBooking() {
    // In a real application, you would send the booking data to a server here
    // For this demo, we'll just show the success message
}