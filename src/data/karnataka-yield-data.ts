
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

const specificYields: Omit<YieldData, 'District'>[] = [
    { Crop: "Rice", Yield: 9.6 },
    { Crop: "Jowar", Yield: 6.6 },
    { Crop: "Ragi", Yield: 5.6 },
    { Crop: "Maize", Yield: 5.8 },
    { Crop: "Groundnut", Yield: 3.3 },
    { Crop: "Cotton", Yield: 2.9 },
    { Crop: "Sugarcane", Yield: 13.4 }
];

// Static data generation
export const yieldData: YieldData[] = districts.flatMap(district => 
    specificYields.map(cropYield => ({
        District: district,
        ...cropYield
    }))
);
