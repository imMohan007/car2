// Car interface
interface Car {
    name: string;
    price: number;
    type: string;
}

// Static car data extracted from HTML (without images)
const rentalCars: Car[] = [
    { name: 'Toyota Camry', price: 50, type: 'Sedan' },
    { name: 'BMW 7 Series', price: 80, type: 'Luxury' },
    { name: 'Mercedes S-Class', price: 100, type: 'Luxury' },
    { name: 'Honda Accord', price: 45, type: 'Sedan' },
    { name: 'Ford Mustang', price: 70, type: 'Luxury' },
    { name: 'Toyota RAV4', price: 55, type: 'SUV' },
    { name: 'Audi Q5', price: 75, type: 'SUV' },
    { name: 'Hyundai Tucson', price: 50, type: 'SUV' },
    { name: 'Chevrolet Malibu', price: 48, type: 'Sedan' },
    { name: 'Jeep Wrangler', price: 65, type: 'SUV' },
    { name: 'Nissan Altima', price: 46, type: 'Sedan' },
    { name: 'Volkswagen Tiguan', price: 58, type: 'SUV' },
    { name: 'Lexus RX', price: 85, type: 'Luxury' },
    { name: 'Kia Optima', price: 47, type: 'Sedan' },
    { name: 'Subaru Forester', price: 60, type: 'SUV' },
    { name: 'Porsche Cayenne', price: 95, type: 'Luxury' },
    { name: 'Mazda CX-5', price: 52, type: 'SUV' },
    { name: 'Chevrolet Equinox', price: 54, type: 'SUV' },
    { name: 'Nissan Sentra', price: 44, type: 'Sedan' },
    { name: 'BMW X3', price: 78, type: 'SUV' },
    { name: 'Honda CR-V', price: 56, type: 'SUV' },
    { name: 'Lexus IS', price: 72, type: 'Luxury' },
    { name: 'Toyota Corolla', price: 43, type: 'Sedan' },
    { name: 'Ford Escape', price: 53, type: 'SUV' },
    { name: 'Mercedes E-Class', price: 90, type: 'Luxury' },
    { name: 'Hyundai Elantra', price: 46, type: 'Sedan' },
    { name: 'Jeep Grand Cherokee', price: 68, type: 'SUV' },
    { name: 'Audi A3', price: 70, type: 'Luxury' },
    { name: 'Kia Sorento', price: 62, type: 'SUV' },
    { name: 'Volkswagen Jetta', price: 45, type: 'Sedan' },
    { name: 'Subaru Outback', price: 59, type: 'SUV' },
    { name: 'Porsche 911', price: 120, type: 'Luxury' },
    { name: 'Toyota Highlander', price: 64, type: 'SUV' },
    { name: 'Nissan Maxima', price: 49, type: 'Sedan' },
    { name: 'BMW 5 Series', price: 82, type: 'Luxury' },
    { name: 'Honda Civic', price: 42, type: 'Sedan' },
    { name: 'Ford Edge', price: 57, type: 'SUV' },
    { name: 'Lexus ES', price: 74, type: 'Luxury' },
    { name: 'Hyundai Santa Fe', price: 61, type: 'SUV' },
    { name: 'Chevrolet Impala', price: 47, type: 'Sedan' },
    { name: 'Cadillac Escalade', price: 110, type: 'Luxury' }
];

const saleCars: Car[] = [
    { name: 'Honda Civic', price: 20000, type: 'Sedan' },
    { name: 'Audi A4', price: 35000, type: 'Sedan' },
    { name: 'Tesla Model 3', price: 45000, type: 'Luxury' },
    { name: 'Toyota Corolla', price: 18500, type: 'Sedan' },
    { name: 'BMW X5', price: 50000, type: 'SUV' },
    { name: 'Ford Explorer', price: 40000, type: 'SUV' },
    { name: 'Mercedes C-Class', price: 42000, type: 'Sedan' },
    { name: 'Subaru Outback', price: 30000, type: 'SUV' },
    { name: 'Kia Telluride', price: 38000, type: 'SUV' },
    { name: 'Porsche 911', price: 90000, type: 'Luxury' },
    { name: 'Mazda CX-5', price: 28000, type: 'SUV' },
    { name: 'Nissan Rogue', price: 27000, type: 'SUV' },
    { name: 'Hyundai Sonata', price: 24000, type: 'Sedan' },
    { name: 'Lexus NX', price: 39000, type: 'SUV' },
    { name: 'Chevrolet Camaro', price: 35000, type: 'Luxury' },
    { name: 'Volkswagen Passat', price: 23000, type: 'Sedan' },
    { name: 'Jeep Cherokee', price: 32000, type: 'SUV' },
    { name: 'BMW 3 Series', price: 41000, type: 'Sedan' },
    { name: 'Toyota Highlander', price: 37000, type: 'SUV' },
    { name: 'Mercedes E-Class', price: 55000, type: 'Luxury' },
    { name: 'Kia Forte', price: 19000, type: 'Sedan' },
    { name: 'Subaru Legacy', price: 25000, type: 'Sedan' },
    { name: 'Audi Q7', price: 60000, type: 'SUV' },
    { name: 'Ford Mustang', price: 38000, type: 'Luxury' },
    { name: 'Honda CR-V', price: 30000, type: 'SUV' },
    { name: 'Nissan Maxima', price: 34000, type: 'Sedan' },
    { name: 'Lexus ES', price: 42000, type: 'Luxury' },
    { name: 'Hyundai Santa Fe', price: 33000, type: 'SUV' },
    { name: 'Chevrolet Equinox', price: 28000, type: 'SUV' },
    { name: 'Volkswagen Atlas', price: 36000, type: 'SUV' },
    { name: 'Toyota Camry', price: 25000, type: 'Sedan' },
    { name: 'Porsche Cayenne', price: 75000, type: 'Luxury' },
    { name: 'Kia Sorento', price: 34000, type: 'SUV' },
    { name: 'Nissan Sentra', price: 20000, type: 'Sedan' },
    { name: 'BMW 5 Series', price: 50000, type: 'Luxury' },
    { name: 'Ford Edge', price: 32000, type: 'SUV' },
    { name: 'Hyundai Elantra', price: 21000, type: 'Sedan' },
    { name: 'Jeep Grand Cherokee', price: 40000, type: 'SUV' },
    { name: 'Audi A3', price: 34000, type: 'Sedan' },
    { name: 'Cadillac Escalade', price: 80000, type: 'Luxury' }
];

// DOM Elements
const rentalSearch = document.getElementById('rental-search') as HTMLInputElement;
const rentalTypeFilter = document.getElementById('rental-type-filter') as HTMLSelectElement;
const rentalPriceFilter = document.getElementById('rental-price-filter') as HTMLSelectElement;
const rentalContainer = document.getElementById('car-container') as HTMLDivElement;
const salesSearch = document.getElementById('sales-search') as HTMLInputElement;
const salesTypeFilter = document.getElementById('sales-type-filter') as HTMLSelectElement;
const salesPriceFilter = document.getElementById('sales-price-filter') as HTMLSelectElement;
const salesContainer = document.getElementById('sales-container') as HTMLDivElement;
const carSelect = document.getElementById('car') as HTMLSelectElement;
const bookingForm = document.getElementById('booking-form') as HTMLFormElement;
const formMessage = document.getElementById('form-message') as HTMLDivElement;
const taxiForm = document.getElementById('taxi-form') as HTMLFormElement;
const taxiFormMessage = document.getElementById('taxi-form-message') as HTMLDivElement;

// Populate car dropdown for rental form
function populateCarDropdown() {
    carSelect.innerHTML = '<option value="">Select a car</option>';
    rentalCars.forEach(car => {
        const option = document.createElement('option');
        option.value = `${car.name} - $${car.price}/day`;
        option.textContent = `${car.name} - $${car.price}/day`;
        carSelect.appendChild(option);
    });
}

// Filter rental cars
function filterRentalCars() {
    const searchTerm = rentalSearch.value.toLowerCase();
    const typeFilter = rentalTypeFilter.value;
    const priceFilter = rentalPriceFilter.value;

    const cars = rentalContainer.querySelectorAll('.car-card');
    cars.forEach((car) => {
        const carElement = car as HTMLElement; // Cast to HTMLElement
        const name = carElement.querySelector('h3')?.textContent?.toLowerCase() || '';
        const type = carElement.dataset.type || '';
        const price = parseFloat(carElement.dataset.price || '0');

        const matchesSearch = name.includes(searchTerm);
        const matchesType = typeFilter === 'all' || type === typeFilter;
        let matchesPrice = true;
        if (priceFilter === 'low') matchesPrice = price <= 50;
        else if (priceFilter === 'medium') matchesPrice = price > 50 && price <= 75;
        else if (priceFilter === 'high') matchesPrice = price > 75;

        carElement.style.display = matchesSearch && matchesType && matchesPrice ? 'block' : 'none';
    });
}

// Filter sales cars
function filterSalesCars() {
    const searchTerm = salesSearch.value.toLowerCase();
    const typeFilter = salesTypeFilter.value;
    const priceFilter = salesPriceFilter.value;

    const cars = salesContainer.querySelectorAll('.car-card');
    cars.forEach((car) => {
        const carElement = car as HTMLElement; // Cast to HTMLElement
        const name = carElement.querySelector('h3')?.textContent?.toLowerCase() || '';
        const type = carElement.dataset.type || '';
        const price = parseFloat(carElement.dataset.price || '0');

        const matchesSearch = name.includes(searchTerm);
        const matchesType = typeFilter === 'all' || type === typeFilter;
        let matchesPrice = true;
        if (priceFilter === 'low') matchesPrice = price <= 25000;
        else if (priceFilter === 'medium') matchesPrice = price > 25000 && price <= 40000;
        else if (priceFilter === 'high') matchesPrice = price > 40000;

        carElement.style.display = matchesSearch && matchesType && matchesPrice ? 'block' : 'none';
    });
}

// Event listeners for filtering
rentalSearch.addEventListener('input', filterRentalCars);
rentalTypeFilter.addEventListener('change', filterRentalCars);
rentalPriceFilter.addEventListener('change', filterRentalCars);
salesSearch.addEventListener('input', filterSalesCars);
salesTypeFilter.addEventListener('change', filterSalesCars);
salesPriceFilter.addEventListener('change', filterSalesCars);

// Toggle sidebar for mobile
const sidebar = document.querySelector('.sidebar') as HTMLElement;
const toggleButton = document.createElement('button');
toggleButton.classList.add('toggle-sidebar');
toggleButton.textContent = '☰ Menu';
document.body.appendChild(toggleButton);

toggleButton.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Highlight active nav link
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach((link) => {
    const anchorElement = link as HTMLAnchorElement; // Cast to HTMLAnchorElement
    anchorElement.addEventListener('click', () => {
        navLinks.forEach((l) => {
            const lElement = l as HTMLAnchorElement; // Cast to HTMLAnchorElement
            lElement.classList.remove('active');
        });
        anchorElement.classList.add('active');
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
        }
    });
});

// Handle car rental form submission
bookingForm.addEventListener('submit', (e: Event) => {
    e.preventDefault();
    const name = (document.getElementById('name') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const car = (document.getElementById('car') as HTMLSelectElement).value;
    const date = (document.getElementById('date') as HTMLInputElement).value;
    const days = (document.getElementById('days') as HTMLInputElement).value;

    if (name && email && car && date && days) {
        formMessage.textContent = `Rental confirmed for ${name}! You have rented a ${car} starting on ${date} for ${days} day(s).`;
        formMessage.style.color = 'green';
        bookingForm.reset();
    } else {
        formMessage.textContent = 'Please fill out all fields.';
        formMessage.style.color = 'red';
    }
});

// Handle taxi booking form submission
taxiForm.addEventListener('submit', (e: Event) => {
    e.preventDefault();
    const pickup = (document.getElementById('pickup') as HTMLInputElement).value;
    const dropoff = (document.getElementById('dropoff') as HTMLInputElement).value;
    const date = (document.getElementById('taxi-date') as HTMLInputElement).value;
    const time = (document.getElementById('taxi-time') as HTMLInputElement).value;
    const passengers = (document.getElementById('passengers') as HTMLInputElement).value;

    if (pickup && dropoff && date && time && passengers) {
        taxiFormMessage.textContent = `Taxi booking confirmed! Pickup from ${pickup} to ${dropoff} on ${date} at ${time} for ${passengers} passenger(s).`;
        taxiFormMessage.style.color = 'green';
        taxiForm.reset();
    } else {
        taxiFormMessage.textContent = 'Please fill out all fields.';
        taxiFormMessage.style.color = 'red';
    }
});

// Initialize
populateCarDropdown();