import styles from "./Course.module.css"

const Course1="HTML";

function Course(){


  const styles={
    backgroundColor:"green",
  }
    return(
          // <div className="card">
          <div style={styles}>
          {/* // <div className={styles.card}> */}
            <img src="" alt=""/>
            {/* <h3>HTML</h3> */}
            <h3>{Course1}</h3>
            {/* <h3>{2+3}</h3> */}

            <p>This is code io's {Course1} course</p>
          </div>
    );
}

export default Course;