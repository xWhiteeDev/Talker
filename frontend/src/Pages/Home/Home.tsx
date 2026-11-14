import CustomText from '../../Components/CustomText/CustomText';
import style from './Home.module.css';
import Side from './Layouts/Side/Side';
import {useAuth} from '../../Hooks/useAuth';
import {debugAvatar} from '../../Assets/debug';
import Feed from './Layouts/Feed/Feed';
import Options from './Layouts/Options/Options';
import UserSide from './Layouts/UserSide/UserSide';
import Search from './Layouts/Search/Search';
import {Outlet, useNavigate} from 'react-router-dom';
import {Icon} from '../../Components/Icon/Icon';
import Shortcuts from './Layouts/Shortcuts/Shortcuts';

export default function Home() {
  const {user, logout} = useAuth();
  const nav = useNavigate();
  if (!user) {
    (async () => await logout())();
    return;
  }
  return (
    <div className={style.homeGrid}>
      <div className={style.service}>
        <Icon name='talker' width='45' height='45' />
        <CustomText color="black" text="Talker" fontSize="1.7rem" fontWeight="600" />
      </div>
      <div className={style.searchbarLayout}>
        <Search nav={nav} />
      </div>
      <div className={style.userLayer}>
        <UserSide
          firstName={user.firstName}
          width="90%"
          height="98%"
          backgroundColor="white"
          borderRadius="10px"
          lastName={user.lastName}
          username="not-completed"
          avatarUrl={debugAvatar}
        />
      </div>
      <div className={style.feedLayer}>
        <Feed />
      </div>
      <div className={style.shortcuts}>
        <Shortcuts />
      </div>
      <div className={style.sideLayout}>
        <Side />
      </div>
      <div className={style.serviceTopRightLayout}>
        <Options />
      </div>
    </div>
  );
}
