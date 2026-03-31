const form = document.getElementById('dietForm');
const results = document.getElementById('results');
const calorieTargetDisplay = document.getElementById('calorieTarget');
const waterTargetDisplay = document.getElementById('waterTarget');
const planContainer = document.getElementById('planContainer');
const resetBtn = document.getElementById('resetBtn');

// Kerala Meal Database
const meals = {
    veg: [
        { day: 'Day 1', breakfast: 'Puttu & Kadala Curry', lunch: 'Red Rice, Sambar, Cabbage Thoran', dinner: '2 Chapathis, Mix Veg Curry' },
        { day: 'Day 2', breakfast: 'Appam & Vegetable Stew', lunch: 'Red Rice, Parippu Curry, Beans Mezhukkupuratti', dinner: 'Oats Uppuma with Veggies' },
        { day: 'Day 3', breakfast: 'Idli & Coconut Chutney', lunch: 'Red Rice, Aviyal, Rasam, Buttermilk', dinner: 'Godhambu Dosa, Tomato Chutney' },
        { day: 'Day 4', breakfast: 'Upma with Banana', lunch: 'Red Rice, Kalan, Beetroot Thoran', dinner: '2 Chapathis, Mushroom Masala' },
        { day: 'Day 5', breakfast: 'Dosa & Sambar', lunch: 'Red Rice, Vendakka Mezhukkupuratti, Moru Curry', dinner: 'Ragi Puttu, Cherupayar Curry' },
        { day: 'Day 6', breakfast: 'Idiyappam & Kadala Curry', lunch: 'Red Rice, Olan, Carrot Thoran', dinner: 'Paneer Tikka with Salad' },
        { day: 'Day 7', breakfast: 'Oats Porridge with Nuts', lunch: 'Red Rice, Sambar, Mixed Veg Thoran', dinner: '2 Chapathis, Dal Fry' }
    ],
    nonveg: [
        { day: 'Day 1', breakfast: 'Puttu & Egg Roast', lunch: 'Red Rice, Fish Curry (Ayala/Mathi), Cabbage Thoran', dinner: '2 Chapathis, Grilled Chicken' },
        { day: 'Day 2', breakfast: 'Appam & Chicken Stew', lunch: 'Red Rice, Fish Peera, Moru Curry', dinner: 'Oats Uppuma with Egg Whites' },
        { day: 'Day 3', breakfast: 'Idli & Coconut Chutney', lunch: 'Red Rice, Chicken Curry (less oil), Salad', dinner: 'Wheat Dosa, Fish Molee' },
        { day: 'Day 4', breakfast: 'Egg Dosa', lunch: 'Red Rice, Sambar, Mathi Fry (Air Fried/Shallow)', dinner: '2 Chapathis, Chicken Tikka' },
        { day: 'Day 5', breakfast: 'Pathiri & Chicken Curry', lunch: 'Red Rice, Prawns Roast, Beans Thoran', dinner: 'Boiled Chicken Breast & Salad' },
        { day: 'Day 6', breakfast: 'Idiyappam & Egg Stew', lunch: 'Red Rice, Beef Ularthiyathu (Lean), Pulissery', dinner: 'Fish Salad Bowl' },
        { day: 'Day 7', breakfast: 'Oats with Boiled Eggs', lunch: 'Red Rice, Fish Curry, Mix Veg Thoran', dinner: '2 Chapathis, Egg Roast' }
    ]
};

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const age = parseInt(document.getElementById('age').value);
    const weight = parseInt(document.getElementById('weight').value);
    const height = parseInt(document.getElementById('height').value);
    const gender = document.getElementById('gender').value;
    const activity = document.getElementById('activity').value;
    const preference = document.getElementById('preference').value;
    const speed = document.getElementById('speed').value;

    // Standard BMR calculation (Mifflin-St Jeor)
    let bmr = 0;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    // Activity Multiplier
    const multipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725
    };
    
    let tdee = bmr * multipliers[activity];

    // Goal Speed Deficit
    const deficits = {
        slow: 250,
        normal: 500,
        fast: 750
    };

    let targetCalories = Math.round(tdee - deficits[speed]);
    if (targetCalories < 1200) targetCalories = 1200; // Minimum safety baseline

    // Calculate water (roughly 0.033 to 0.04 liters per kg)
    let waterTarget = (weight * 0.035).toFixed(1);

    // Update UI
    calorieTargetDisplay.innerText = `${targetCalories} kcal`;
    waterTargetDisplay.innerText = `${waterTarget} Liters`;

    // Render Meals
    renderMeals(preference);

    // Swap Views
    form.classList.add('hidden');
    results.classList.remove('hidden');
});

resetBtn.addEventListener('click', () => {
    results.classList.add('hidden');
    form.classList.remove('hidden');
});

function renderMeals(pref) {
    planContainer.innerHTML = '';
    const selectedPlan = meals[pref];

    selectedPlan.forEach(dayPlan => {
        const card = document.createElement('div');
        card.className = 'day-card';
        card.innerHTML = `
            <h4>${dayPlan.day}</h4>
            <div class="meal">
                <span class="meal-type">Breakfast</span>
                <span class="meal-food">${dayPlan.breakfast}</span>
            </div>
            <div class="meal">
                <span class="meal-type">Lunch</span>
                <span class="meal-food">${dayPlan.lunch}</span>
            </div>
            <div class="meal">
                <span class="meal-type">Dinner</span>
                <span class="meal-food">${dayPlan.dinner}</span>
            </div>
        `;
        planContainer.appendChild(card);
    });
}
