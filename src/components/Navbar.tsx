const Nav = () => {
    return (
        <>
            <div className="grid grid-cols-3 justify-between items-center mx-18 my-5">
                <div>
                    <img src="/logo-one.svg" alt="" />
                </div>
                <div className="">
                    <ul className="flex gap-15">
                        <li className="cursor-pointer hover:font-medium text-lg">Home</li>
                        <li className="cursor-pointer hover:font-medium text-lg">About</li>
                        <li className="cursor-pointer hover:font-medium text-lg flex gap-2 items-center "><span>Services</span> <img src="/dropdown.svg" alt="" /></li>
                        <li className="cursor-pointer hover:font-medium text-lg">Portfolio</li>
                    </ul>
                </div>
                <div className="flex gap-3 ml-auto">
                    <button className="px-8 py-2 rounded-full border border-black cursor-pointer">Login in</button>
                    <button className="px-6 py-2 rounded-full bg-black text-white cursor-pointer">Get in touch</button>
                </div>
            </div>
        </>
    )
}

export default Nav