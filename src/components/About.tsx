const About = () => {
    return (
        <> <div>
            <div className="w-full px-[74px] pt-[62px] pb-24">
                <div className="w-[877px] h-[218px] gap-[18px]">
                    <div className="w-full h-[50px]">
                        <h1 className=" font-semibold text-[42px] leading-[120%]  text-[#3769CA]">
                            About the Project
                        </h1>

                    </div>
                    <div className="w-full h-[150px]">
                        <p className="font-normal text-[20px] leading-[150%] pt-[18px] tracking-[0]
 text-[#0D2C53]">
                            Resident Care Hub is a comprehensive platform designed to streamline care coordination for long-term care facilities. It offers seamless access to essential resources, tools, and information, ensuring efficient communication between caregivers, residents, and families. With a user-friendly interface and tailored solutions, the website empowers care providers to enhance their services and improve the quality of life for residents.
                        </p>

                    </div>

                </div>

            </div>
            <img src="demo-book.png" alt="" className="w-full h-[675px]" />

        </div>
            <div className="pt-24 pb-[50px] flex justify-center">
                <h1 className="font-semibold text-[42px] leading-[120%] tracking-[0] text-center"
                >Key Features Delivered</h1>
            </div>
            <div className="bg-[#1E1E1E] py-[56px] pr-[75px] w-full h-[678px] opacity-100 rotate-0 flex ">
                <div >
                    <img src="OD15EW1 1.png" alt="" className="w-[793px] h-[560px]  opacity-100 rotate-0  "
                    />
                </div><div className="py-[60px] ">
                    <div className="w-[577px] h-[490px] opacity-100 rotate-0  flex flex-col gap-[26px]"
                    >
                        <div className="bg-white rounded-md  text-sm text-gray-700 border border-gray-300 flex items-start">
                            <div className="bg-blue-200 rounded-full w-12 h-12 flex items-center justify-center text-xs font-bold text-gray-800 m-[-12px]">
                                01
                            </div>
                            <div className="px-[68.5px] py-[20px] w-full h-[128px]">   <p className=" font-normal text-[20px] leading-[132%] tracking-[0%]">
                                Trusted by startups and enterprises delivered successful projects across fintech, healthtech, e-commerce,
                            </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-md  text-sm text-gray-700 border border-gray-300 flex items-start">
                            <div className="bg-blue-200 rounded-full w-12 h-12 flex items-center justify-center text-xs font-bold text-gray-800 m-[-12px]">
                                02
                            </div>
                            <div className="px-[68.5px] py-[20px] w-full h-[128px]">   <p className=" font-normal text-[20px] leading-[132%] tracking-[0%]">
                                Trusted by startups and enterprises delivered successful projects across fintech, healthtech, e-commerce,
                            </p>
                            </div>
                        </div>
                        <div className="bg-white rounded-md  text-sm text-gray-700 border border-gray-300 flex items-start">
                            <div className="bg-blue-200 rounded-full w-12 h-12 flex items-center justify-center text-xs font-bold text-gray-800 m-[-12px]">
                                03
                            </div>
                            <div className="px-[68.5px] py-[20px] w-full h-[128px]">   <p className=" font-normal text-[20px] leading-[132%] tracking-[0%]">
                                Trusted by startups and enterprises delivered successful projects across fintech, healthtech, e-commerce,
                            </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default About;