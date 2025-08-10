import err from '../../assets/err.png'
import { Link } from 'react-router-dom';

const ErrorPage = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen gap-10">
            <img src={err} alt="" className="w-96 h-80" />
            <h1 className="text-4xl bg-red-700 font-2xl">Yeh kya kar raha hai.BKL?

            </h1>
            <Link to="/" className="text-4xl bg-slate-700 m-9 p-8 rounded-md border-green-500 border-2">Dekh kya raha hai BSDK.Wapas jaa....</Link>
        </div>
    );
};

export default ErrorPage;