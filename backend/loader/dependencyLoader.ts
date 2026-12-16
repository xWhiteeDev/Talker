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
import {EventsRepository} from "../dependencies/Events/EventsRepository.js";
import {EventsService} from "../dependencies/Events/EventsService.js";
import {EventsController} from "../dependencies/Events/EventsController.js";

export const dbPool = createPool();
const accountRepository = new AccountRepository(dbPool);
const accountService = new AccountService(accountRepository);

const friendsRepository = new friendshipRepository(dbPool);
const friendsService = new friendshipService(friendsRepository);
export const friendsController = new friendshipController(friendsService);

const postRepository = new PostRepository(dbPool);
const postService = new PostService(postRepository, accountService);
export const postController = new PostController(postService);

const postReactionRepository = new PostReactionRepository(dbPool);
const postReactionService = new PostReactionService(postReactionRepository);
export const postReactionController = new PostReactionController(postReactionService, postService);

const commentsRepository = new CommentsRepository(dbPool);
const commentsService = new CommentsService(commentsRepository, postService);
export const commentsController = new CommentsController(commentsService);

const commentReactionRepository = new CommentReactionRepository(dbPool);
const commentReactionService = new CommentReactionService(commentReactionRepository, postService, commentsService);
export const commentReactionController = new CommentReactionController(commentReactionService);

const searchRepository = new SearchRepository(dbPool);
const searchService = new SearchService(searchRepository);
export const searchController = new SearchController(searchService);

const personalRepository = new PersonalRepository(dbPool);
const personalService = new PersonalService(personalRepository);

const blockedRepository = new BlockedAccountsRepository(dbPool);
const blockedService = new BlockedAccountsService(blockedRepository);


const codeRepository = new CodeRepository(dbPool);
const codeService = new CodeService(codeRepository, accountService, Emailer);
const transactionRunner = new TransactionRunner(dbPool);

const profileService = new ProfileService(accountService, postService, friendsService, personalService, blockedService);
const shortcutService = new ShortcutsService(friendsService);

const eventsRepository = new EventsRepository(dbPool);
const eventsService = new EventsService(eventsRepository);

export const eventsController = new EventsController(eventsService);
export const shortcutsController = new ShortcutsController(shortcutService)
export const profileController = new ProfileController(profileService);
export const authService = new AuthService(accountService, personalService, codeService, Emailer, transactionRunner);
export const authController = new AuthController(authService);
export const codeController = new CodeController(codeService);
