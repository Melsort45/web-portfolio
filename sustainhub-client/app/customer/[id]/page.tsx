import { useRouter } from "next/router";

const CustomerPage = () => {
    const router = useRouter();
    const { id } = router.query; 

    return(
        <div className="flex flex-col flex-1 times-center justify-center bg-zinc-50 font-sans dak:bg-black">
            <p>Customer Page: {id}</p>
        </div>
    );

}

export default CustomerPage; 