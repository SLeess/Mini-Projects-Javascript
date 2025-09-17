
interface StudentProps {
  name?: string;
  age?: number;
  isStudent?: boolean;
}

function Student({ name = "Guest", age = 0, isStudent = false }: StudentProps){
    const stylesDiv={
        fontFamily: "Arial, sans-serif",
        fontSize: "2em",
        padding: "10px",
        border: "1px solid hsl(0, 0%, 50%, 0.8",
    };

    const stylesP = {
        margin: "0",
    };

    return(
        <div style={stylesDiv}>
            <p style={stylesP}>Name: {name}</p>
            <p style={stylesP}>Age: {age}</p>
            <p style={stylesP}>Student: {isStudent ? "Yes": "No"}</p>
        </div>
    );
}

export default Student;