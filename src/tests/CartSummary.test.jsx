import {render,screen} from "@testing-library/react";
import CartSummary from "../components/CartSummary";

test("shows correct cart items",()=>{

const cart=[
{name:"Laptop",price:50000},
{name:"Mobile",price:20000}
];

render(<CartSummary cart={cart}/>);

expect(screen.getByText("Total Items: 2")).toBeTruthy();

});
