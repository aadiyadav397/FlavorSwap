import axios from "axios";

const USDA_BASE_URL = "https://api.nal.usda.gov/fdc/v1";

const REQUIRED_NUTRIENTS = {
  calories: 1008,
  protein: 1003,
  fat: 1004,
  carbohydrates: 1005,
  sodium: 1093
};

export async function searchFoodNutrition(query: string) {
  const apiKey = process.env.USDA_API_KEY;

  if (!apiKey) {
    throw new Error("USDA API key is missing.");
  }

  const response = await axios.post(
    `${USDA_BASE_URL}/foods/search`,
    {
      query,
      dataType: ["Foundation", "SR Legacy"],
      pageSize: 10
    },
    {
      params: { api_key: apiKey }
    }
  );

  return response.data.foods.map((food: any) => {
    const nutrients: Record<string, number | null> = {};

    for (const [name, nutrientId] of Object.entries(REQUIRED_NUTRIENTS)) {
      const found = food.foodNutrients.find(
        (item: any) => item.nutrientId === nutrientId
      );

      nutrients[name] = found ? found.value : null;
    }

    return {
      fdcId: food.fdcId,
      description: food.description,
      dataType: food.dataType,
      nutrients
    };
  });
}
