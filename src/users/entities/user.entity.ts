import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

// @Entity() tells TypeORM: "Hey, this is a database table!"
// Think of it like creating a form template that says what information we collect
@Entity('users')
export class User {
  // PRIMARY KEY - Like a student ID number, unique for each user
  // PrimaryGeneratedColumn means the database automatically creates this number
  @PrimaryGeneratedColumn('uuid') // uuid = a super long random ID like: "a1b2c3d4-e5f6..."
  id: string;

  // USERNAME - What people call themselves in the app
  // @Column() means "this is a field in the database"
  @Column({ unique: true }) // unique: true means no two users can have the same username
  username: string;

  // EMAIL - For account recovery (we won't show this to others)
  @Column({ unique: true }) // Each email can only be used once
  email: string;

  // PASSWORD - We'll scramble this with bcrypt (like turning it into secret code)
  @Column()
  password: string;

  // DISPLAY NAME - Optional: What shows on their profile (can be nickname)
  @Column({ nullable: true }) // nullable: true means users can leave this empty
  displayName: string;

  // BIO - A short description about themselves
  @Column({ type: 'text', nullable: true }) // type: 'text' allows long text
  bio: string;

  // AVATAR URL - Profile picture link
  @Column({ nullable: true })
  avatarUrl: string;

  // AGE RANGE - We don't ask exact age for privacy (just "20-30", "30-40", etc.)
  @Column({ nullable: true })
  ageRange: string;

  // LOCATION - Just city/country, not exact address (privacy!)
  @Column({ nullable: true })
  location: string;

  // JOURNEY START DATE - When they were diagnosed (optional, helps track progress)
  @Column({ type: 'date', nullable: true })
  journeyStartDate: Date;

  // IS VERIFIED - Did they complete the verification process?
  @Column({ default: false }) // default: false means new users start as "not verified"
  isVerified: boolean;

  // IS ACTIVE - Is the account active or suspended?
  @Column({ default: true }) // New accounts are active by default
  isActive: boolean;

  // BIOMETRIC ENABLED - Did they turn on fingerprint/face unlock?
  @Column({ default: false })
  biometricEnabled: boolean;

  // LAST LOGIN - When did they last open the app?
  @Column({ type: 'timestamp', nullable: true })
  lastLogin: Date;

  // CREATED AT - When was this account created?
  // @CreateDateColumn automatically sets this when the user signs up
  @CreateDateColumn()
  createdAt: Date;

  // UPDATED AT - When was this account last modified?
  // @UpdateDateColumn automatically updates whenever we change anything
  @UpdateDateColumn()
  updatedAt: Date;

  // PREFERENCES - JSON field for app settings (notifications, theme, etc.)
  @Column({ type: 'jsonb', nullable: true }) // jsonb is PostgreSQL's JSON storage
  preferences: {
    notifications?: boolean;
    theme?: 'light' | 'dark';
    language?: string;
    dailyQuotes?: boolean;
  };
}
