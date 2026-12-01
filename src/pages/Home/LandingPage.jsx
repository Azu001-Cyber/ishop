import Button from "../../components/ui/Button";
import Caption from "../../components/ui/Caption";
import Footer from "../../components/ui/Footer";

export default function Page() {
    return (

        <>
            <div className="mb-50">

                <main className="px-5 p-5 flex flex-col justify-center items-center max-h-96 space-y-10 text-center h-screen">

                    <div className="space-y-5">
                        <h1 className="text-h1">Your products. <br /> One link. Your own <br /> online shop.</h1>
                        <p className="text-muted">Create a simple online store front, list your <br /> products, and let Customers pay you right on your shop.</p>
                    </div>

                    <div className="">
                        <Button to={'/create-shop'} className={'btn min-h-control'} label={'Create your shop'}
                        />
                        {/* <Button to={'*'} className={'btn-ghost min-h-control'} label={'Become an early seller'}/> */}
                    </div>
                </main>
            </div>

            <Footer>
                <div className="border-t border-line px-5 py-5 space-y-2">
                    <Caption text={"Customers don't need an account."}/>
                    <Caption text={"Customers pay securely on your shop."}/>
                </div>
            </Footer>
        </>
    );
}