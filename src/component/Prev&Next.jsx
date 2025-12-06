const Prev_Next_btn = ({ page, setpage } /* catch the props that come from img_render component */) => {

  const Handle_Prev = () => {
    if (page > 1) {
      setpage((p) => p - 1);
    }
  };

  const Handle_Next = () => {
    setpage((p) => p + 1);
  };

  return (
    <div className="flex mx-auto ">
      <button
        className="bg-amber-300 border rounded-lg w-20 text-black font-bold wm-2 h-10 m-10 cursor-pointer"
        onClick={Handle_Prev}
      >
        Prev
      </button>

      <button
        className="bg-amber-300 border rounded-lg w-20 text-black font-bold wm-2 h-10 m-10 cursor-pointer"
        onClick={Handle_Next}
      >
        Next
      </button>
    </div>
  );
};

export default Prev_Next_btn;
