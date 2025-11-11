const hero = () => {
    return (
        <>
            <div className="bg-[url('/header-bg.png')] bg-cover bg-center h-[777px]  ">
                <div className="py-[135px] px-[75px] ">
                    <div className="text-white space-y-11 w-[686px] h-[507.98px]">
                        <div className="space-y-7">
                            <div>
                                <img src="/arrow.svg" alt="" />
                            </div>
                            <div>
                                <h1 className="font-medium text-5xl">Resident Care Hub</h1>
                            </div>
                            <div>
                                <p className="text-[#FFFFFF] w-[646px] font-normal text-[20px] leading-[132%] tracking-[0]">
                                    Tamreeni is one of the most successful, rising star apps in the UAE, dev
                                    by TekRevol with a rule-based algorithm for personalized fitness plans,
                                    achieving over 3 million downloads, a significant 40% increase in user
                                    engagement, and a massive 60% increase in the retention rate.
                                </p>
                            </div>
                            <div>
                                <button className="w-[124px] cursor-pointer bg-white h-[39px] opacity-100 rotate-0 flex justify-center items-center rounded-[35px] "
                                ><p className="font-normal text-black text-[18px] leading-[100%]">Web link</p></button>

                            </div>
                        </div>
                        <div className="flex gap-7">
                            <div className="space-y-3 pt-3">
                                <h1 className="font-medium text-2xl">Platform</h1>
                                <p className="text-lg font-light text-[#FFFFFF]">Mobile Application</p>
                            </div>

                            <div className="bg-white h-[105px] w-px"></div>


                            <div className="space-y-3 pt-3">
                                <h1 className="font-medium text-2xl">Deliverables</h1>
                                <p className="text-lg font-light text-[#FFFFFF]">Research, UI/UX, Design System, Development</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default hero