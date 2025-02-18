export default function ExtraCategories({ img }: { img: string }) {
    return (
        <>
            {/* card */}
            <button className="card bg-base-100 w-64 shadow-xl group relative rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow">
                {/* shown first */}
                <div className="relative">
                    {/* image */}
                    <figure>
                        <img
                            src={img}
                            alt=""
                            className="w-full h-full object-fill transition-all duration-300 group-hover:blur-sm group-hover:brightness-50"
                        />
                    </figure>

                </div>
                {/* hidden and shown on-hover */}
                <div className="card-body absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-transparent justify-center">
                    {/* checked */}
                    <div className="flex justify-center items-center">
                        <svg xmlns="http://www.w3.org/2000/svg"
                            className="h-72 w-72"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round">
                            <path d="M8 12L10 14L15 9" />
                        </svg>

                    </div>

                </div>
            </button>
        </>

    )
}