import {render,screen,fireEvent} from "@testing-library/react";
import ProductCard from "../components/ProductCard";

test("renders product name",()=>{

const product={name:"Laptop",price:50000};
const mockAdd=jest.fn();

render(<ProductCard product={product} addToCart={mockAdd}/>);

expect(screen.getByText("Laptop")).toBeTruthy();

});

test("button click event works",()=>{

const product={name:"Laptop",price:50000};
const mockAdd=jest.fn();

render(<ProductCard product={product} addToCart={mockAdd}/>);

fireEvent.click(screen.getByText("Add to Cart"));

expect(mockAdd).toHaveBeenCalled();

});
