import add_user from '../../Assets/Icons/ico_add_user.svg?raw';
import apple from '../../Assets/Icons/ico_apple.svg?raw';
import arrow_r from '../../Assets/Icons/ico_arrow_r.svg?raw';
import circle_plus from '../../Assets/Icons/ico_circle_plus.svg?raw';
import email from '../../Assets/Icons/ico_email.svg?raw';
import google from '../../Assets/Icons/ico_google.svg?raw';
import home from '../../Assets/Icons/ico_home.svg?raw';
import phone from '../../Assets/Icons/ico_phone.svg?raw';
import password from '../../Assets/Icons/ico_password.svg?raw';
import arrow_flip from '../../Assets/Icons/ico_arrow_flip.svg?raw';
import accept from '../../Assets/Icons/ico_accept.svg?raw';
import adventures from '../../Assets/Icons/ico_adventures.svg?raw';
import chat from '../../Assets/Icons/ico_chat.svg?raw';
import gift from '../../Assets/Icons/ico_gift.svg?raw';
import group from '../../Assets/Icons/ico_group.svg?raw';
import heart_chat from '../../Assets/Icons/ico_heart_chat.svg?raw';
import news from '../../Assets/Icons/ico_news.svg?raw';
import iphone from '../../Assets/Icons/ico_iphone.svg?raw';

import filter from '../../Assets/Icons/ico_filter.svg?raw';
import global from '../../Assets/Icons/ico_global.svg?raw';
import heart from '../../Assets/Icons/ico_heart.svg?raw';
import locked from '../../Assets/Icons/ico_locked.svg?raw';
import logout from '../../Assets/Icons/ico_logout.svg?raw';
import magnifier from '../../Assets/Icons/ico_magnifier.svg?raw';
import media from '../../Assets/Icons/ico_media.svg?raw';
import messages from '../../Assets/Icons/ico_messages.svg?raw';
import profile from '../../Assets/Icons/ico_profile.svg?raw';
import saved from '../../Assets/Icons/ico_saved.svg?raw';
import settings from '../../Assets/Icons/ico_settings.svg?raw';
import users from '../../Assets/Icons/ico_users.svg?raw';
import notification from '../../Assets/Icons/ico_notification.svg?raw';
import add from '../../Assets/Icons/ico_add.svg?raw';
import moon from '../../Assets/Icons/ico_moon.svg?raw';
import sun from '../../Assets/Icons/ico_sun.svg?raw';
import help from '../../Assets/Icons/ico_help.svg?raw';
import normal_plus from '../../Assets/Icons/ico_normal_plus.svg?raw';

import photo_upload from '../../Assets/Icons/ico_photo_upload.svg?raw';
import pin_place from '../../Assets/Icons/ico_pin_place.svg?raw';
import tag from '../../Assets/Icons/ico_tag_friends.svg?raw';
import gif from '../../Assets/Icons/ico_gif.svg?raw';
import comments from '../../Assets/Icons/ico_comments.svg?raw';
import posts from '../../Assets/Icons/ico_posts.svg?raw';
import add_post from '../../Assets/Icons/ico_add_post.svg?raw';
import sad from '../../Assets/Icons/ico_sad.svg?raw';
import reply from '../../Assets/Icons/ico_reply.svg?raw';
import talker from '../../Assets/Icons/ico_talker.svg?raw';
import disabled from '../../Assets/Icons/ico_block.svg?raw';
import birthday from '../../Assets/Icons/ico_birthday.svg?raw';
import gender from '../../Assets/Icons/ico_gender.svg?raw';
import send from '../../Assets/Icons/ico_send.svg?raw';
import clock from '../../Assets/Icons/ico_clock.svg?raw';
import deny from '../../Assets/Icons/ico_deny.svg?raw';
import remove from '../../Assets/Icons/ico_remove.svg?raw';
import wait from '../../Assets/Icons/ico_wait.svg?raw';
import verified from '../../Assets/Icons/ico_verified.svg?raw';
import unverified from '../../Assets/Icons/ico_unverified.svg?raw';
import edit from '../../Assets/Icons/ico_edit.svg?raw';
import circle_up from '../../Assets/Icons/ico_circle_up.svg?raw';
import username from '../../Assets/Icons/ico_username.svg?raw';
import connections from '../../Assets/Icons/ico_connections.svg?raw';
import events from '../../Assets/Icons/ico_events.svg?raw';
import pin from '../../Assets/Icons/ico_pin.svg?raw';
import trend from '../../Assets/Icons/ico_trend.svg?raw';
import research from '../../Assets/Icons/ico_research.svg?raw';
import unpin from '../../Assets/Icons/ico_unpin.svg?raw';
import internet from '../../Assets/Icons/ico_internet.svg?raw';

export const Icons = {
    add_user,
    apple,
    arrow_r,
    circle_plus,
    email,
    google,
    home,
    phone,
    password,
    arrow_flip,
    accept,
    adventures,
    chat,
    gift,
    group,
    heart_chat,
    news,
    iphone,
    filter,
    global,
    heart,
    locked,
    logout,
    magnifier,
    media,
    messages,
    profile,
    saved,
    settings,
    users,
    notification,
    add,
    help,
    moon,
    sun,
    normal_plus,
    pin_place,
    tag,
    photo_upload,
    gif,
    comments,
    posts,
    add_post,
    sad,
    reply,
    talker,
    disabled,
    birthday,
    gender,
    send,
    clock,
    deny,
    remove,
    wait,
    verified,
    unverified,
    edit,
    circle_up,
    username,
    connections,
    events,
    pin,
    trend,
    research,
    unpin,
    internet
} as const;

export type IconName = keyof typeof Icons;