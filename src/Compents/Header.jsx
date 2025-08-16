export default function Top() {
  return (
    <section className="relative">
      <div className="container z-20">
        {/* الهيدر */}

        <div className="flex justify-between items-center">
          <h1 className="ml-[50px] text-[#4ea38e] mt-[20px]">Trekt.</h1>
          <div className="flex gap-5 items-center ">
            <ul className="flex mt-[20px] gap-3">
              <li>Home</li>
              <li>About us</li>
              <li>Blog</li>
              <li>content</li>
            </ul>

            <button className="text-white mr-[100px] bg-[#45b094] font-semibold px-4 py-2 rounded-full"> 
              Get STARNTED
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
