import { HashLoader } from 'react-spinners';
import style from './LoadingPage.module.css';
import CustomText from '../../CustomText/CustomText';

export function LoadingPage() {
  return (
    <div className={style.loadingContainer}>
      <div className={style.text}>
        <CustomText text="Content loading" fontSize="2rem" color="black" fontWeight="600" />
        <CustomText text="(Loading depends from your connection)" fontSize="0.7rem" color="black" fontWeight="600" />
      </div>
      <HashLoader loading color="#070707" size={20} aria-label="Loading Spinner" />
    </div>
  );
}
