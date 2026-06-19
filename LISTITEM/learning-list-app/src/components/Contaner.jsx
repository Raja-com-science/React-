import styles from "./Contaner.module.css";

const Contaner=(props)=>{
  return (
  <div className={styles.Contaner}>{props.children}</div>
  )
}
export default Contaner;