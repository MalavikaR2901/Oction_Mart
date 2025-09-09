/**
 * @fileoverview Defines the User interface for the application.
 * This type is used across the frontend for managing user data.
 */
import api from '../index';
// User Interface
// Represents the structure of a user object received from the API.
export interface User {
    /** The unique identifier for the user. */
    id: string;
  
    /** The user's username, which is a unique identifier for login. */
    username: string;
  
    /** The type of user, which determines their role and permissions. */
    user_type: 'buyer' | 'seller' | 'auctioneer' | 'admin';
  
    /** The user's display name (optional). */
    name?: string;
  
    /** The user's email address (optional). */
    email?: string;
  
    /** The current approval status of the user account. */
    approval_status?: string;
  }
  