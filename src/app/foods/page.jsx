import FoodsCart from "@/components/FoodCart/FoodsCart";

const FoodsPage = async () => {
  const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");
  const data = await res.json();
  const foods = data.data;
  console.log(foods);
  return (
    <div>
      <h1>Foods:{foods.length} </h1>
    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
    {foods.map((food) => (
        <FoodsCart food={food} key={food.id} />
      ))}
    </div>
    </div>
  );
};

export default FoodsPage;
