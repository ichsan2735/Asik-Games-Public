export default function CarouselBanner() {
    return (<>
        {/* carousel */}
        < div className="carousel rounded-xl w-1/2 h-full" >
            <div id="slide1" className="carousel-item relative w-full">
                <img
                    src="https://w0.peakpx.com/wallpaper/503/780/HD-wallpaper-kay-o-x-jett-valorant-game-poster.jpg"
                    className="w-full" />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide4" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide2" className="carousel-item relative w-full">
                <img
                    src="https://static0.gamerantimages.com/wordpress/wp-content/uploads/2024/11/marvel-rivals-cover.jpg"
                    className="w-full" />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div >
    </>
    )
}