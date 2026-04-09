import App from "next/app";
import DashboardLayout from "../layout";
import ProductList from "@/components/products/product-list";

export default function DashbordProduct(){
    return(
        <main>
            <h1>Product Page</h1>
            <section className="m-11">
                <ProductList/>
            </section>
            
        </main>
        
    )
}