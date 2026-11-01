import {useState} from 'react';
import style from './PostCreator.module.css';
import type {IPost} from '../../../../../../../../types/components/IPost';
import {useAPI} from '../../../../../../../../hooks/useAPI';
import {Validify} from '../../../../../../../../services/Validify';
import {useAuth} from '../../../../../../../../hooks/useAuth';
import ContentCreator from '../../../../../../../Components/Creator/ContentCreator';
import type {ICreatorOptionBarIconAction} from '../../../../../../../Components/Creator/types';
import {dataIcons, postValidateConfiguration} from './PostCreator.cfg';

interface IPostCreatorProps {
  setLatestPosts(value: React.SetStateAction<IPost[] | undefined>): void;
}

export default function PostCreator(props: IPostCreatorProps) {
  const [visibleIconsIndex, setVisibleIconsIndex] = useState<number>(0);
  const {request} = useAPI();
  const {user} = useAuth();

  if (!user) {
    throw new Error('User not provided! Cannot do that operation');
  }
  const handlePublishPost = async (content: string, topic?: string) => {
    try {
      if (!content || !topic) return false;
      const payload = {
        text: content,
        topic: topic,
        visibleFor: dataIcons[visibleIconsIndex].data,
      };
      const isPayloadValid: boolean = Validify.validateObject(payload, postValidateConfiguration);

      if (!isPayloadValid) return false;

      const result = await request<IPost>('/api/posts', 'POST', payload);
      if (result.success && result.data) {
        props.setLatestPosts((prev) => {
          const createdPost: IPost | undefined = result.data;
          if (!createdPost) return prev ?? [];
          return [createdPost];
        });
      } else {
        console.log('Post not added');
      }
    } catch (error) {
      console.error(error);
    }
  };
  const incrementVisibleState = () => setVisibleIconsIndex((prev) => dataIcons[prev + 1] ? prev += 1 : prev = 0);

  const creatorAdditionalChangableIcons: ICreatorOptionBarIconAction[] = [
    {
      name: 'global',
      iconName: 'global',
      width: '25',
      height: '25',
      index: visibleIconsIndex,
      dataIcons: dataIcons,
      action: () => incrementVisibleState()
    },
  ];


  return (
    <div className={style.container}>
      <ContentCreator
        backgroundColor='#e6e6e621'
        placeholder="Provide more context here"
        topic='Share things with whole world!'
        contentType="post"
        width="100%"
        height="100%"
        withBookmark={false}
        borderRadius='0px'
        buttonText='Publish'
        icons={creatorAdditionalChangableIcons}
        placeholderIco='add_post'
        onClick={handlePublishPost}
      />
    </div>
  );
}
