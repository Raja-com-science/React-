import styles from "./componant.module.css";

const Componant=(props)=>{
  return (<div className={styles.Componant}>{props.children}</div>)
}
export default Componant;