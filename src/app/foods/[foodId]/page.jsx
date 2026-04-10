import Image from "next/image";
import Link from "next/link";

const FoodDetails = async ({ params }) => {
  const { foodId } = await params;
  const res = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`,
  );
  const data = await res.json();
  const foods = data.data;

  const { id, dish_name, image_link, price, rating, origin_and_popularity } =
    foods;

  console.log(foods);

  return (
    <div className="text-center my-5">
      <h1
        className="text-2xl underline font-bold
            "
      >
        Show Details of food{foodId}
      </h1>

      <div className="p-5 mt-5 border-2 rounded-2xl ">
        <Image
        className="mx-auto"
        width="400" height="200" src={image_link} alt={dish_name} />
        <h1>{dish_name}</h1>
        <p className="inline-flex border-2 p-1 rounded-xl overflow-hidden">
          {id}
        </p>
        <p className="text-2xl mt-3">Price: {price}</p>
        <p className="inline-flex border px-8 rounded-sm shadow-2xl border-green-400 text-green-500 font-bold my-1 overflow-hidden">
          Rating: {rating}
        </p>
        <p >{origin_and_popularity}</p>
        <Link href="/foods">
        <button className="btn btn-primary">Go Back</button>
        </Link>
      </div>
    </div>
  );
};

export default FoodDetails;
