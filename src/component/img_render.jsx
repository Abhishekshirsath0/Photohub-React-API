import axios from "axios";
import { useEffect, useState } from "react";
import Loading from "./Loading";
import Prev_Next_btn from "./Prev&Next";

const Img_to_render = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setpage] = useState(5);

  // this is api that fetch data from server

  const GetuserData = async (pg = page) => {
    setLoading(true);

    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${pg}&limit=28`
    );
    setUserData(response.data); //store data using useState setUserData

    setLoading(false);
  };

  useEffect(() => {
    GetuserData();
  }, [page]);

  let printUserData; 



  // this is for image rendaring with URL,DOWNLOAD URL,AUTHOR NAME
  if (userData.length > 0) {
    printUserData = userData.map((ele, idx) => {
      return (
        <a
          href={ele.url}
          className="flex flex-col m-5 bg-amber-50 rounded-2xl"
          key={idx}
        >
          <div className="h-60 w-60 m-4 shadow-lg rounded-lg overflow-hidden transition-transform hover:scale-105">
            <img
              src={ele.download_url}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <h1 className="text-black font-bold ml-5">{ele.author}</h1>
        </a>
      );
    });
  }




  //  this is Ternary Operator for if data are not fatchd then show spinner until data fetch

  return (
    <div className="flex items-center justify-center min-h-screen">
      {loading ? (
        <Loading />
      ) : (
        <div className="flex flex-wrap justify-center items-center min-h-screen">
          {printUserData}

         <Prev_Next_btn page={page} setpage={setpage} />     {/* passing the state as Props to other component */}
        </div>
      )}
    </div>
  );
};

export default Img_to_render;
