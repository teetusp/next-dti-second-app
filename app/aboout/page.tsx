import { Kanit } from "next/font/google";

const kanit = Kanit({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700"],
});
export default function About() {
    return (
        <div>
            <h1>About Page</h1>
            <h3 className= {kanit.className}>เกี่ยวกับเรา</h3>
            <hr />
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
                Reiciendis veniam a, culpa rerum saepe, blanditiis sit, quibusdam dolore voluptatum temporibus facilis. 
                Quasi veritatis facere, eveniet fugit obcaecati voluptatibus odio dolores.
            </p>
        </div>
    );
}