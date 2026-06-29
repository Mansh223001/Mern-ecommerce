import {useParams} from "react-router-dom";

export default function OrderSuccess(){
    const {id} = useParams();

    const goHome=()=>{
        window.location.href = "/";
    }

    return (
        <div className="max-w-4xl mx-auto p-6 text-center">
            <h1 className="text-3xl font-bold text-green-600">
                Order Placed Successfully
            </h1>

            <p className="mt-4">Your Order ID:
                <span className="font-semiBold text-green-600">{id}</span>
            </p>

            <button onClick={goHome} className="mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600">
                Continue Shopping
            </button>
            
        </div>
    )
}