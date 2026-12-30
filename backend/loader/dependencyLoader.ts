import {AuthController} from '../dependencies/Auth/authController.js';
import {createPool} from '../database/database.js';
import {AuthService} from '../dependencies/Auth/authService.js';
import {AccountRepository} from '../dependencies/Account/accountRepository.js';
import {AccountService} from '../dependencies/Account/accountService.js';
import {friendshipRepository} from '../dependencies/Friendship/friendshipRepository.js';
import {friendshipService} from '../dependencies/Friendship/friendshipService.js';
import {friendshipController} from '../dependencies/Friendship/friendshipController.js';
import {PostRepository} from '../dependencies/Post/postRepository.js';
import {PostService} from '../dependencies/Post/postService.js';
import {PostController} from '../dependencies/Post/postController.js';
import {PostReactionRepository} from '../dependencies/PostReaction/postReactionRepository.js';
import {PostReactionService} from '../dependencies/PostReaction/postReactionService.js';
import {PostReactionController} from '../dependencies/PostReaction/postReactionController.js';
import {CommentsRepository} from '../dependencies/Comments/CommentsRepository.js';
import {CommentsService} from '../dependencies/Comments/CommentsService.js';
import {CommentsController} from '../dependencies/Comments/CommentsController.js';
import {CommentReactionRepository} from '../dependencies/CommentReaction/CommentReactionRepository.js';
import {CommentReactionService} from '../dependencies/CommentReaction/CommentReactionService.js';
import {CommentReactionController} from '../dependencies/CommentReaction/CommentReactionController.js';
import {SearchService} from '../dependencies/Search/SearchService.js';
import {SearchController} from '../dependencies/Search/SearchController.js';
import {CodeRepository} from '../dependencies/Code/codeRepository.js';
import {CodeService} from '../dependencies/Code/codeService.js';
import {CodeController} from '../dependencies/Code/codeController.js';
import {Emailer} from '../services/Resend/Resend.js';
import {PersonalRepository} from '../dependencies/Personal/PersonalRepository.js';
import {PersonalService} from '../dependencies/Personal/PersonalService.js';
import {TransactionRunner} from '../database/helper/transactionRunner.js';
import {SearchRepository} from '../dependencies/Search/SearchRepository.js';
import {ProfileService} from '../dependencies/Profile/profileService.js';
import {ProfileController} from '../dependencies/Profile/profileController.js';
import {BlockedAccountsRepository} from '../dependencies/BlockedAccounts/BlockedAccountsRepository.js';
import {BlockedAccountsService} from '../dependencies/BlockedAccounts/BlockedAccountsService.js';
import {ShortcutsController} from "../dependencies/Shortcuts/shortcutsController.js";
import {ShortcutsService} from "../dependencies/Shortcuts/shortcutsService.js";
import {CalendarEventsRepository} from "../dependencies/CalendarEvents/CalendarEventsRepository.js";
import {CalendarEventsService} from "../dependencies/CalendarEvents/CalendarEventsService.js";
import {CalendarEventsController} from "../dependencies/CalendarEvents/CalendarEventsController.js";
import {EventParticipantsRepository} from "../dependencies/EventParticipants/EventParticipantsRepository.js";
import {EventParticipantService} from "../dependencies/EventParticipants/EventParticipantService.js";
import {EventParticipantController} from "../dependencies/EventParticipants/EventParticipantController.js";
import {FavoriteProfilesRepository} from "../dependencies/FavoriteProfiles/favoriteProfilesRepository.js";
import {FavoriteProfilesService} from "../dependencies/FavoriteProfiles/favoriteProfilesService.js";
import {FavoriteProfilesController} from "../dependencies/FavoriteProfiles/favoriteProfilesController.js";
import {PinnedPostsRepository} from "../dependencies/PinnedPosts/pinnedPostsRepository.js";
import {PinnedPostsService} from "../dependencies/PinnedPosts/pinnedPostsService.js";
import {SuggestedUsersRepository} from "../dependencies/SuggestedUsers/suggestedUsersRepository.js";
import {SuggestedUsersService} from "../dependencies/SuggestedUsers/suggestedUsersService.js";
import {SuggestedUsersController} from "../dependencies/SuggestedUsers/suggestedUsersController.js";
import {ActiveFriendsRepository} from "../dependencies/ActiveFriends/activeFriendsRepository.js";
import {ActiveFriendsService} from "../dependencies/ActiveFriends/activeFriendsService.js";
import {ActiveFriendsController} from "../dependencies/ActiveFriends/activeFriendsController.js";
import {HeartbeatTrafficRepository} from "../Heartbeat/heartbeatTrafficRepository.js";
import {HeartbeatTrafficService} from "../Heartbeat/heartbeatTrafficService.js";
import {HeartbeatTrafficController} from "../Heartbeat/heartbeatTrafficController.js";


export const dbPool = createPool();
const transactionRunner = new TransactionRunner(dbPool);

const accountRepository = new AccountRepository(dbPool);
const accountService = new AccountService(accountRepository);

const friendsRepository = new friendshipRepository(dbPool);
const friendsService = new friendshipService(friendsRepository);

const calendarEventsRepository = new CalendarEventsRepository(dbPool);
const calendarEventsService = new CalendarEventsService(calendarEventsRepository,transactionRunner);

const eventParticipantsRepository = new EventParticipantsRepository(dbPool);
const eventParticipantsService = new EventParticipantService(eventParticipantsRepository,calendarEventsService);

const postRepository = new PostRepository(dbPool);
const postService = new PostService(postRepository, accountService,friendsService);

const postReactionRepository = new PostReactionRepository(dbPool);
const postReactionService = new PostReactionService(postReactionRepository,postService);

const commentsRepository = new CommentsRepository(dbPool);
const commentsService = new CommentsService(commentsRepository, postService);

const commentReactionRepository = new CommentReactionRepository(dbPool);
const commentReactionService = new CommentReactionService(commentReactionRepository, postService, commentsService);

const searchRepository = new SearchRepository(dbPool);
const searchService = new SearchService(searchRepository);

const personalRepository = new PersonalRepository(dbPool);
const personalService = new PersonalService(personalRepository);

const blockedRepository = new BlockedAccountsRepository(dbPool);
const blockedService = new BlockedAccountsService(blockedRepository, friendsService);


const codeRepository = new CodeRepository(dbPool);
const codeService = new CodeService(codeRepository, accountService, Emailer);

const favoriteProfileRepository = new FavoriteProfilesRepository(dbPool);
const favoriteProfileService = new FavoriteProfilesService(favoriteProfileRepository,blockedService);


const profileService = new ProfileService(accountService, postService, friendsService, personalService, blockedService);
const shortcutService = new ShortcutsService(friendsService,favoriteProfileService);

const pinnedPostsRepository = new PinnedPostsRepository(dbPool);
const pinnedPostsService = new PinnedPostsService(pinnedPostsRepository,postService)

const suggestedUsersRepository = new SuggestedUsersRepository(dbPool);
const suggestedUsersService = new SuggestedUsersService(suggestedUsersRepository);

const activeFriendsRepository = new ActiveFriendsRepository(dbPool);
const activeFriendsService = new ActiveFriendsService(activeFriendsRepository)

const heartbeatRepository = new HeartbeatTrafficRepository(dbPool);
const heartbeatService = new HeartbeatTrafficService(heartbeatRepository);

export const heartbeatController = new HeartbeatTrafficController(heartbeatService)
export const activeFriendsController = new ActiveFriendsController(activeFriendsService)
export const suggestedUsersController = new SuggestedUsersController(suggestedUsersService)

export const favoriteProfileController = new FavoriteProfilesController(favoriteProfileService)
export const searchController = new SearchController(searchService);
export const commentReactionController = new CommentReactionController(commentReactionService);
export const commentsController = new CommentsController(commentsService);
export const postReactionController = new PostReactionController(postReactionService);
export const postController = new PostController(postService,pinnedPostsService);
export const friendsController = new friendshipController(friendsService);

export const eventParticipantsController = new EventParticipantController(eventParticipantsService)
export const calendarEventsController = new CalendarEventsController(calendarEventsService)
export const shortcutsController = new ShortcutsController(shortcutService,pinnedPostsService)
export const profileController = new ProfileController(profileService);
export const authService = new AuthService(accountService, personalService, codeService, Emailer, transactionRunner);
export const authController = new AuthController(authService);
export const codeController = new CodeController(codeService);
