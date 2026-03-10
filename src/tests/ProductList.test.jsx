import {render,screen} from "@testing-library/react";
import ProductList from "../components/ProductList";

test("renders product list",()=>{

const products=[
{id:1,name:"Laptop",price:50000},
{id:2,name:"Mobile",price:20000}
];

render(<ProductList products={products} addToCart={()=>{}}/>);

expect(screen.getByText("Laptop")).toBeTruthy();
expect(screen.getByText("Mobile")).toBeTruthy();

});
