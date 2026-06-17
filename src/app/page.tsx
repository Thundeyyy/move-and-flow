import Image from "next/image";
import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export default function Home() {
    return (
        <div>
            <section className="w-[80%] mx-auto my-10 flex justify-center gap-15">
                <div className="flex flex-col justify-between">
                    <div>
                        <h1
                            className={`w-[550px] text-[85px] font-bold leading-21 ${playfairDisplay.className}`}
                        >
                            Explore your physical and spiritual intelligence
                        </h1>

                        <h2 className="w-[600px] text-[26px] text-[#404040] font-normal leading-8 mt-8">
                            A space where anatomy is studied not only as a
                            structure, but as an expression of the body.
                        </h2>
                    </div>
                    <div className="w-full flex justify-center items-center mb-9 gap-5">
                        <button className="group/button relative inline-flex items-center justify-center overflow-hidden rounded-md bg-[#2b2525] backdrop-blur-lg px-6 py-2 text-base font-semibold text-white transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-xl hover:shadow-gray-600/50 border border-white/20">
                            <span className="text-lg">Join the journey</span>
                            <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(-100%)] group-hover/button:duration-1000 group-hover/button:[transform:skew(-13deg)_translateX(100%)]">
                                <div className="relative h-full w-10 bg-white/20"></div>
                            </div>
                        </button>
                    </div>
                </div>
                <Image
                    src="/img/yoga_pose_img.jpg"
                    alt="Yoga"
                    width={720}
                    height={960}
                    className="object-cover w-[420px] flex justif"
                />
            </section>
            <section className="w-full bg-[#f0e4e4] h-auto flex justify-center gap-15 py-15">
                <div className="w-[500px] h-[500px] bg-[#b8b8b8]"></div>
                <div className="w-[500px] h-[500px]">
                    <h1 className="font-bold text-[46px] leading-10">
                        Lorem ipsum dolor sit amet
                    </h1>
                    <h2 className="font-medium text-[20px] leading-8 mt-5">
                        consectetur adipisicing elit. Debitis voluptatibus,
                        dolorem, odit autem, quia voluptas modi temporibus quod
                        iusto accusantium similique. Soluta, tempore repellendus
                        deleniti tenetur numquam nobis sit consequatur Lorem
                        ipsum dolor, sit amet consectetur adipisicing elit.
                        Perferendis nemo mollitia voluptatum vel velit, unde
                        sapiente dolore, provident vitae delectus possimus,
                        nobis quod reprehenderit? Harum sint quae optio illo!
                        Modi.
                    </h2>
                </div>
            </section>
            <section className="w-full h-[700px]"></section>
        </div>
    );
}
