
export const districts = [
    "Bagalkote", "Ballari (Bellary)", "Belagavi (Belgaum)", "Bengaluru (Bangalore) Rural", "Bengaluru (Bangalore) Urban",
    "Bidar", "Chamarajanagara", "Chikkaballapura", "Chikkamagaluru", "Chitradurga",
    "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan",
    "Haveri", "Kalaburagi (Gulbarga)", "Kodagu", "Kolara", "Koppala",
    "Mandya", "Mysuru (Mysore)", "Raichuru", "Ramanagara", "Shivamogga (Shimoga)",
    "Tumakuru", "Udupi", "Uttara Kannada", "Vijayapura (Bijapur)", "Yadgiri", "Vijayanagara"
];

export const crops = ["Rice", "Jowar", "Ragi", "Maize", "Groundnut", "Cotton", "Sugarcane"];

export const backgroundColors = [
  '#4CAF50', '#FFC107', '#9C27B0', '#2196F3', '#F44336', '#FF9800', '#009688',
  '#673AB7', '#E91E63', '#3F51B5', '#CDDC39', '#795548'
];

type YieldData = {
    District: string;
    Crop: string;
    Yield: number;
};

// Mock data generation
export const yieldData: YieldData[] = districts.flatMap(district => 
    crops.map(crop => {
        let baseYield = 5;
        if (crop === 'Rice') baseYield = 10;
        if (crop === 'Jowar') baseYield = 8;
        if (crop === 'Ragi') baseYield = 4;
        if (crop === 'Maize') baseYield = 6;
        if (crop === 'Groundnut') baseYield = 3;
        if (crop === 'Cotton') baseYield = 2;
        if (crop === 'Sugarcane') baseYield = 15;
        
        // Add some random variation
        const randomFactor = (Math.random() - 0.5) * 4; // between -2 and 2
        const yieldValue = parseFloat((baseYield + randomFactor).toFixed(1));
        
        return {
            District: district,
            Crop: crop,
            Yield: Math.max(0.5, yieldValue) // Ensure yield is not negative
        };
    })
);
