import style from './Home.module.css';
import Side from './Layouts/Side/Side';
import {useAuth} from '../../Hooks/useAuth';
import Feed from './Layouts/Feed/Feed';
import Options from './Layouts/Options/Options';
import Search from './Layouts/Search/Search';
import {useNavigate} from 'react-router-dom';
import Userside from './Layouts/Userside/Userside';
import ServiceLogo from '../../Components/ServiceLogo/ServiceLogo';
import {EventsLayout} from "./Layouts/EventsLayout/EventsLayout.tsx";


interface LayoutMember {
  className: string;
  visualElement: React.ReactNode;
  id:number
}


export default function Home() {
  const {user, logout} = useAuth();
  const nav = useNavigate();
  if (!user) {
    (async () => await logout())();
    return;
  }
  const layouts: LayoutMember[] = [
    {
      className: style.searchbarLayout,
      visualElement: <Search nav={nav} />,
      id:1
    },
    {
      className: style.userLayout,
      visualElement: <Userside
        firstName={user.firstName}
        width="20rem"
        height="98%"
        backgroundColor="white"
        borderRadius="10px"
        lastName={user.lastName}
        username={user.username}
        avatarUrl={user.avatar}

      />,
      id:2
    },
    {
      className:style.eventsLayout,
      visualElement:<EventsLayout/>,
      id:3
    },
    {
      className: style.feedLayout,
      visualElement: <Feed />,
      id:4
    },
    {
      className: style.sideLayout,
      visualElement: <Side navigate={nav} />,
      id:5
    },
    {
      className: style.optionsLayout,
      visualElement: <Options />,
      id:6
    }

  ];


  return (
    <div className={style.homeGrid}>
      <div className={style.service}>
        <ServiceLogo serviceLogoDimensions={{height: '45', width: '45'}} description='Talker' descriptionBehaviour='right' descriptionFontSize='1.5rem' />
      </div>
      {layouts.map(layout => <div key={layout.id} className={layout.className}>{layout.visualElement}</div>)}
    </div>
  );
}
