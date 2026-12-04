import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Shield,
  LogIn,
  KeyRound,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  UserCheck,
  Smartphone,
  ExternalLink,
  Mail,
  Zap,
  RefreshCw,
  Layers,
  FileCheck2,
  AlertCircle,
  Building,
  Briefcase,
  Inbox,
  User,
  Users,
  Check,
  Copy,
  Globe,
  Eye,
  EyeOff,
  ArrowLeft
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

export default function Experience() {
  const { user, redirectToSSO } = useContext(AuthContext);
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [accountType, setAccountType] = useState('private'); // 'private' | 'child' | 'business'
  const [businessSubType, setBusinessSubType] = useState('primary'); // 'primary' | 'secondary'
  const [businessEntityType, setBusinessEntityType] = useState('sole'); // 'sole' | 'organization'
  const [activeStep, setActiveStep] = useState(1);
  const [showCreatePassword, setShowCreatePassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSelectAccountType = (type) => {
    setAccountType(type);
    setActiveStep(1);
  };

  const handleSelectBusinessSubType = (subType) => {
    setBusinessSubType(subType);
    setActiveStep(1);
  };

  const heroHeadingWords = [
    { text: 'Master', accent: false },
    { text: 'the', accent: false },
    { text: 'BETA', accent: true },
    { text: 'Login', accent: true },
    { text: 'Experience', accent: false }
  ];

  const heroDescriptionLines = [
    'A guided, step-by-step walkthrough detailing how our Single Sign-On',
    '(SSO) gateway and B2Auth security verify your identity before granting',
    'access to your candidate portal and enterprise workspaces.'
  ];

  const heroRootVariants = {
    hidden: {},
    visible: {}
  };

  const heroBadgeVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const heroHeadingContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  };

  const heroHeadingWordVariants = {
    hidden: {
      y: '115%',
      opacity: 0,
      filter: 'blur(8px)'
    },
    visible: {
      y: '0%',
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const heroDescContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 0.6,
        staggerChildren: 0.15
      }
    }
  };

  const heroDescLineVariants = {
    hidden: {
      y: 30,
      opacity: 0,
      filter: 'blur(6px)'
    },
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const heroButtonsContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 0.95,
        staggerChildren: 0.1
      }
    }
  };

  const heroLeftButtonVariants = {
    hidden: {
      x: -48,
      scale: 0.94,
      opacity: 0
    },
    visible: {
      x: 0,
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const heroRightButtonVariants = {
    hidden: {
      x: 48,
      scale: 0.94,
      opacity: 0
    },
    visible: {
      x: 0,
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const heroCardsContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 1.25,
        staggerChildren: 0.2
      }
    }
  };

  const heroCardItemVariants = {
    hidden: {
      y: 60,
      scale: 0.95,
      opacity: 0
    },
    visible: {
      y: 0,
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const heroCardInnerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 0.14,
        staggerChildren: 0.08
      }
    }
  };

  const heroCardIconVariants = {
    hidden: {
      y: 12,
      scale: 0.82,
      opacity: 0
    },
    visible: {
      y: 0,
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const heroCardContentVariants = {
    hidden: {
      y: 12,
      opacity: 0
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  // BNX Mail Login Guide State
  const [bnxAccountType, setBnxAccountType] = useState('child'); // 'child' | 'business'
  const [bnxStep, setBnxStep] = useState(1);
  const [copiedText, setCopiedText] = useState('');

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const bnxChildSteps = [
    {
      id: 1,
      number: '01',
      title: 'Navigate to BNX Mail Login & Enter Address',
      shortTitle: 'Access Portal & Address',
      subtitle: 'Open the authentication portal and enter your child account identifier',
      description: 'Visit the official BNX Mail portal at https://www.bnxmail.com/login. Enter your designated child account address or username. If you omit the "@" domain, the platform automatically appends @bnxmail.com.',
      credentials: [
        { label: 'Assigned Address', value: 'alex.turner@bnxmail.com', hint: 'Provided by your organization or parent account' },
        { label: 'Account Tier', value: 'Child Account / Personal Sub-account', hint: 'Delegated mailbox' }
      ],
      keyNotes: [
        'Auto-completion: typing "alex.turner" automatically formats as alex.turner@bnxmail.com.',
        'Child accounts are created and provisioned under a parent organization or main account holder.'
      ],
      nextSteps: 'Proceed to enter your mailbox security password.',
      screenType: 'child_step1'
    },
    {
      id: 2,
      number: '02',
      title: 'Input Password & Configure Session Duration',
      shortTitle: 'Password & Preferences',
      subtitle: 'Enter your encrypted password with optional session persistence',
      description: 'Enter your mailbox password in the password field. You can use the visibility eye toggle to verify your input. Enable "Stay signed in" on trusted devices to maintain seamless token caching.',
      credentials: [
        { label: 'Mailbox Password', value: '••••••••••••', hint: 'Encrypted via TLS 1.3 on submission' },
        { label: 'Session Setting', value: 'Stay signed in (Active)', hint: 'Caches session safely in local token storage' }
      ],
      keyNotes: [
        'Select "Stay signed in" on private devices to avoid repetitive authentications throughout the workday.',
        'If you forget your password, use the "Forgot password?" link to receive an authorized recovery link.'
      ],
      nextSteps: 'System checks if multi-factor authentication (2FA) is enforced on this account.',
      screenType: 'child_step2'
    },
    {
      id: 3,
      number: '03',
      title: 'Two-Factor Authentication (If Enabled)',
      shortTitle: '2FA Verification',
      subtitle: 'Verify with 6-digit Authenticator App code or Backup Recovery Code',
      description: 'If two-factor authentication (2FA) is configured for your mailbox or enforced by your administrator, enter the 6-digit OTP code from Google Authenticator or an 8-character backup recovery code.',
      credentials: [
        { label: 'Primary 2FA Code', value: '582 914', hint: '6-digit time-based code refreshing every 30s' },
        { label: 'Backup Recovery', value: 'B9K2-X7M4', hint: '8-character emergency backup code' }
      ],
      keyNotes: [
        'Authenticator codes refresh every 30 seconds for dynamic threat protection.',
        'No phone available? Use "Enter Backup Recovery Code" or "Send OTP to secondary email" for instant access.'
      ],
      nextSteps: 'Once verified, the authorization token is issued and your session initializes.',
      screenType: 'child_step3'
    },
    {
      id: 4,
      number: '04',
      title: 'Direct Mailbox Redirection & Post-Login Setup',
      shortTitle: 'Access Inbox & Features',
      subtitle: 'Automatic redirection to your private inbox workspace at /inbox',
      description: 'Upon successful verification, the system securely caches your access token and redirects you directly to /inbox. Your private mailbox is immediately live and ready for everyday communication.',
      credentials: [
        { label: 'Landing Destination', value: 'https://www.bnxmail.com/inbox', hint: 'Secure private mailbox' },
        { label: 'Authenticated State', value: 'Active Session: alex.turner@bnxmail.com', hint: 'Dedicated quota & folders' }
      ],
      keyNotes: [
        'Dedicated Inbox: Compose, receive, star, schedule, and organize emails into personalized folders.',
        'Custom Preferences: Configure personal email signatures, notification tones, and themes in Settings.',
        'Privacy Guaranteed: Child mailboxes operate with private inboxes while respecting organization boundaries.'
      ],
      nextSteps: 'Start reading and sending collaborative emails immediately with real-time sync.',
      screenType: 'child_step4'
    }
  ];

  const bnxBusinessSteps = [
    {
      id: 1,
      number: '01',
      title: 'Enter Primary Business Administrator Credentials',
      shortTitle: 'Corporate Identity',
      subtitle: 'Log in with your corporate domain address or organization admin account',
      description: 'Navigate to https://www.bnxmail.com/login. As an organization owner or IT administrator, enter your official custom domain address (e.g., admin@acme-corp.com) and master password.',
      credentials: [
        { label: 'Corporate Address', value: 'admin@acme-enterprises.com', hint: 'Custom domain linked with company DNS' },
        { label: 'Account Tier', value: 'Business Account (Organization Primary)', hint: 'Master administrator role' }
      ],
      keyNotes: [
        'Supports verified corporate domains with enterprise DNS records (MX, SPF, DKIM).',
        'Grants master administrative oversight over team members, storage quotas, and child mailboxes.'
      ],
      nextSteps: 'Proceed to enterprise security verification.',
      screenType: 'business_step1'
    },
    {
      id: 2,
      number: '02',
      title: 'Enterprise Multi-Factor Security Check',
      shortTitle: 'Admin MFA Security',
      subtitle: 'Enforce high-trust authentication for corporate administrative privileges',
      description: 'Business accounts require elevated verification to protect corporate communications and intellectual property. Complete the 2FA prompt using your hardware key, Authenticator app, or admin backup key.',
      credentials: [
        { label: 'Admin Passcode', value: '719 384', hint: 'High-trust TOTP security signature' },
        { label: 'Account Safeguard', value: 'Suspension & Intrusion Shield Active', hint: 'Monitors unapproved IPs' }
      ],
      keyNotes: [
        'Multi-factor authentication protects against unauthorized domain hijacking and administrative abuse.',
        'Includes automated detection of restricted status with built-in instant administrative appeal workflows.'
      ],
      nextSteps: 'System checks organization onboarding and domain verification status.',
      screenType: 'business_step2'
    },
    {
      id: 3,
      number: '03',
      title: 'First-Time Domain & Onboarding Verification Check',
      shortTitle: 'Domain Validation',
      subtitle: 'Automatic routing for pending domain setup or DNS MX configuration',
      description: 'If your organization is logging in for the first time or has incomplete domain setup (onboarded === false), BNX Mail automatically guides you to /signup/business-onboarding to validate DNS MX, SPF, and DKIM records.',
      credentials: [
        { label: 'Onboarding Route', value: 'https://www.bnxmail.com/signup/business-onboarding', hint: 'Domain validation wizard' },
        { label: 'Required DNS Records', value: 'MX (mx1.bnxmail.com), SPF (v=spf1), DKIM', hint: '100% deliverability' }
      ],
      keyNotes: [
        'Fully verified organizations bypass this step automatically and proceed straight to the dashboard.',
        'Proper DNS configuration guarantees company emails never land in recipient spam folders.'
      ],
      nextSteps: 'Once domain records are verified, the full Business Suite is unlocked.',
      screenType: 'business_step3'
    },
    {
      id: 4,
      number: '04',
      title: 'All Inbox & Enterprise Management Suite Access',
      shortTitle: 'All Inbox & Admin Suite',
      subtitle: 'Access unified All Inbox, team provisioning, and storage controls',
      description: 'Upon login, the business workspace unlocks the centralized All Inbox view, unifying incoming threads across all company sub-accounts and designated team inboxes into one synchronized command center.',
      credentials: [
        { label: 'Unified Destination', value: 'https://www.bnxmail.com/inbox (All Inbox Mode)', hint: 'Centralized admin hub' },
        { label: 'Master Privileges', value: 'All Inbox • User Management • Quota Allocation', hint: 'Full admin rights' }
      ],
      keyNotes: [
        'All Inbox View: Filter and monitor messages across all company child accounts simultaneously.',
        'Team Provisioning: Create, edit, and manage child account mailboxes for employees and departments.',
        'Enterprise Suite: Access Bulk Mail delivery, Mail Backup & Vault, and organization-wide spam filters.'
      ],
      nextSteps: 'Manage enterprise email routing, provision team members, or monitor company-wide mail streams.',
      screenType: 'business_step4'
    }
  ];

  const accountTypes = [
    {
      id: 'private',
      name: 'Private Account',
      desc: 'For personal use.',
      icon: User
    },
    {
      id: 'child',
      name: 'Child Account',
      desc: 'For children with parental verification.',
      icon: Users
    },
    {
      id: 'business',
      name: 'Business Account',
      desc: 'For business owners and business users.',
      icon: Building
    }
  ];

  const businessSubTypes = [
    {
      id: 'primary',
      name: 'Primary Account',
      desc: 'Set up the main business account and organization profile.',
      icon: Building
    },
    {
      id: 'secondary',
      name: 'Secondary Account',
      desc: 'Join an existing business account using your Business ID.',
      icon: Briefcase
    }
  ];

  const getRegistrationSteps = () => {
    if (accountType === 'private') {
      return [
        {
          id: 1,
          number: '01',
          title: 'Personal Details',
          shortTitle: 'Personal Details',
          description:
            'Provide your required personal information to set up your individual BETA identity profile.',
          highlights: [
            {
              icon: User,
              title: 'Accurate Identity Information',
              desc: 'Enter your legal first name, last name, and date of birth as required during sign-up.'
            },
            {
              icon: Shield,
              title: 'Protected Profile Storage',
              desc: 'Personal details are encrypted and never shared outside authorized BETA services.'
            },
            {
              icon: CheckCircle2,
              title: 'Unified Account Readiness',
              desc: 'Your profile carries across BETA Careers, assessments, and BNXmail.'
            }
          ],
          visualType: 'personal_details',
          previewMeta: {
            heading: 'Personal Details',
            subtitle: 'Enter your personal information to get started.',
            firstName: 'e.g., Aarav',
            lastName: 'e.g., Sharma',
            dob: 'DD / MM / YYYY'
          }
        },
        {
          id: 2,
          number: '02',
          title: 'Choose Your Email Address',
          shortTitle: 'Choose Email',
          description:
            'Select your preferred @bnxmail.com email address to serve as your unified sign-in identifier.',
          highlights: [
            {
              icon: Mail,
              title: 'Preferred BNXmail Handle',
              desc: 'Choose a clean, memorable username paired with the @bnxmail.com domain.'
            },
            {
              icon: RefreshCw,
              title: 'Real-Time Availability Check',
              desc: 'The registration screen checks availability immediately before reserving your address.'
            },
            {
              icon: Globe,
              title: 'Single Sign-On Identifier',
              desc: 'Use this email address to sign in across all BETA workspaces and portals.'
            }
          ],
          visualType: 'choose_email',
          previewMeta: {
            heading: 'Choose Your Email Address',
            subtitle: 'Select your preferred BNXmail username.',
            username: 'e.g., aarav.sharma',
            domain: '@bnxmail.com'
          }
        },
        {
          id: 3,
          number: '03',
          title: 'Mobile Number Verification',
          shortTitle: 'Mobile Verification',
          description:
            'Verify your active mobile number using a one-time SMS verification code to secure your account.',
          highlights: [
            {
              icon: Smartphone,
              title: 'Active Mobile Number',
              desc: 'Enter a valid mobile number capable of receiving one-time verification messages.'
            },
            {
              icon: KeyRound,
              title: 'One-Time Verification Code',
              desc: 'Enter the 6-digit code sent to your mobile device to confirm ownership.'
            },
            {
              icon: Shield,
              title: 'Account Recovery Safeguard',
              desc: 'Verified mobile numbers help protect password resets and sign-in alerts.'
            }
          ],
          visualType: 'mobile_verification',
          previewMeta: {
            heading: 'Mobile Number Verification',
            subtitle: 'Verify your phone number with a 6-digit code.',
            phone: 'e.g., +91 98765 43210'
          }
        },
        {
          id: 4,
          number: '04',
          title: 'Create Password',
          shortTitle: 'Create Password',
          description:
            'Create and confirm a strong password to finalize your Private Account registration.',
          highlights: [
            {
              icon: Lock,
              title: 'Strong Password Criteria',
              desc: 'Combine uppercase and lowercase letters, numbers, and special characters.'
            },
            {
              icon: CheckCircle2,
              title: 'Password Confirmation',
              desc: 'Re-enter your password accurately to prevent typos before completing setup.'
            },
            {
              icon: Shield,
              title: 'Encrypted Credential Handling',
              desc: 'Passwords are hashed and transmitted exclusively over TLS-encrypted channels.'
            }
          ],
          visualType: 'create_password',
          previewMeta: {
            heading: 'Create Password',
            subtitle: 'Set a secure password for your BETA account.',
            ctaLabel: 'Create Private Account'
          }
        }
      ];
    }

    if (accountType === 'child') {
      return [
        {
          id: 1,
          number: '01',
          title: 'Child Details',
          shortTitle: 'Child Details',
          description:
            'Provide the required child profile information before initiating parental verification.',
          highlights: [
            {
              icon: User,
              title: 'Child Identity Details',
              desc: 'Enter the child’s first name, last name, and date of birth accurately.'
            },
            {
              icon: Users,
              title: 'Supervised Account Structure',
              desc: 'Child accounts are linked with a verified parent BNXmail account for safety.'
            },
            {
              icon: Shield,
              title: 'Age-Appropriate Protection',
              desc: 'Ensures appropriate security safeguards from the first step of registration.'
            }
          ],
          visualType: 'personal_details',
          previewMeta: {
            heading: 'Child Details',
            subtitle: 'Enter the child’s basic profile information.',
            firstName: 'e.g., Maya',
            lastName: 'e.g., Nair',
            dob: 'DD / MM / YYYY'
          }
        },
        {
          id: 2,
          number: '02',
          title: 'Parent Verification',
          shortTitle: 'Parent Verification',
          description:
            'Enter the parent’s BNXmail email address and verify the code sent to their inbox. Parental verification is required before continuing.',
          highlights: [
            {
              icon: Mail,
              title: 'Parent BNXmail Address',
              desc: 'Provide an active parent @bnxmail.com email address to receive approval.'
            },
            {
              icon: KeyRound,
              title: 'Verification Code via Parent BNXmail',
              desc: 'A one-time verification code is sent directly to the parent’s BNXmail account.'
            },
            {
              icon: Shield,
              title: 'Mandatory Before Continuing',
              desc: 'Registration cannot proceed to email or password setup until parental verification is confirmed.'
            }
          ],
          visualType: 'parent_verification'
        },
        {
          id: 3,
          number: '03',
          title: 'Choose Your Email Address',
          shortTitle: 'Choose Email',
          description:
            'Select the child’s @bnxmail.com email address once parental verification has been completed.',
          highlights: [
            {
              icon: Mail,
              title: 'Dedicated Child BNXmail Address',
              desc: 'Choose an appropriate username paired with the @bnxmail.com domain.'
            },
            {
              icon: RefreshCw,
              title: 'Instant Availability Check',
              desc: 'Confirms the chosen child email handle is unique and ready to register.'
            },
            {
              icon: Shield,
              title: 'Parent-Approved Address',
              desc: 'Operates with supervised boundaries linked to the verifying parent account.'
            }
          ],
          visualType: 'choose_email',
          previewMeta: {
            heading: 'Choose Child Email Address',
            subtitle: 'Select the child’s @bnxmail.com address.',
            username: 'e.g., maya.nair',
            domain: '@bnxmail.com'
          }
        },
        {
          id: 4,
          number: '04',
          title: 'Mobile Number Verification',
          shortTitle: 'Mobile Verification',
          description:
            'Complete the required mobile number verification by confirming the SMS verification code.',
          highlights: [
            {
              icon: Smartphone,
              title: 'Mobile Contact Verification',
              desc: 'Enter the mobile number used for verification and account security alerts.'
            },
            {
              icon: KeyRound,
              title: '6-Digit SMS Code',
              desc: 'Input the verification code received via SMS to validate the mobile number.'
            },
            {
              icon: Shield,
              title: 'Recovery Protection',
              desc: 'Adds a trusted verification factor for future sign-in and recovery.'
            }
          ],
          visualType: 'mobile_verification',
          previewMeta: {
            heading: 'Mobile Number Verification',
            subtitle: 'Complete the required mobile verification step.',
            phone: 'e.g., +91 98765 43210'
          }
        },
        {
          id: 5,
          number: '05',
          title: 'Create Password',
          shortTitle: 'Create Password',
          description:
            'Create and confirm a strong password to finish setting up the Child Account.',
          highlights: [
            {
              icon: Lock,
              title: 'Unique, Strong Password',
              desc: 'Use a secure combination of letters, numbers, and symbols not used elsewhere.'
            },
            {
              icon: CheckCircle2,
              title: 'Confirm Password Match',
              desc: 'Verify both password entries match before finalizing account creation.'
            },
            {
              icon: Shield,
              title: 'Safe Sign-In Readiness',
              desc: 'The child account is ready for supervised BNXmail and BETA access.'
            }
          ],
          visualType: 'create_password',
          previewMeta: {
            heading: 'Create Child Password',
            subtitle: 'Create and confirm the child account password.',
            ctaLabel: 'Create Child Account'
          }
        }
      ];
    }

    if (accountType === 'business' && businessSubType === 'secondary') {
      return [
        {
          id: 1,
          number: '01',
          title: 'Personal Name',
          shortTitle: 'Personal Name',
          description:
            'Enter your personal name to identify yourself as a secondary user joining an existing business account.',
          highlights: [
            {
              icon: User,
              title: 'User Identity',
              desc: 'Enter your full personal name as it should appear inside your organization workspace.'
            },
            {
              icon: Users,
              title: 'Team Member Onboarding',
              desc: 'Designed for employees and team users joining a pre-established business account.'
            },
            {
              icon: Shield,
              title: 'Streamlined Setup',
              desc: 'Requires only your personal name and verified business credentials to proceed.'
            }
          ],
          visualType: 'secondary_name'
        },
        {
          id: 2,
          number: '02',
          title: 'Business Details',
          shortTitle: 'Business Details',
          description:
            'Enter the Business Name and Business ID of the existing organization you are joining.',
          highlights: [
            {
              icon: Building,
              title: 'Business Name',
              desc: 'Enter the exact registered business name created by your primary account holder.'
            },
            {
              icon: KeyRound,
              title: 'Business ID Verification',
              desc: 'Provide the unique Business ID shared by your organization administrator to link your account.'
            },
            {
              icon: CheckCircle2,
              title: 'Workspace Association',
              desc: 'Connects your secondary account directly to the authorized corporate workspace.'
            }
          ],
          visualType: 'secondary_business'
        }
      ];
    }

    // Business -> Primary Account (6 steps)
    return [
      {
        id: 1,
        number: '01',
        title: 'Choose Business Type',
        shortTitle: 'Business Type',
        description:
          'Select whether you are registering as a Sole Proprietorship or an Organization before completing verification.',
        highlights: [
          {
            icon: User,
            title: 'Sole Proprietorship',
            desc: 'Designed for individual business owners and independent practitioners.'
          },
          {
            icon: Building,
            title: 'Organization',
            desc: 'Built for registered companies, teams, and multi-user corporate workspaces.'
          },
          {
            icon: Zap,
            title: 'Tailored Verification Path',
            desc: 'Step 2 automatically adapts to match the business type you select here.'
          }
        ],
        visualType: 'business_type'
      },
      {
        id: 2,
        number: '02',
        title: 'Business Verification',
        shortTitle: 'Business Verification',
        description:
          businessEntityType === 'sole'
            ? 'Complete verification for your Sole Proprietorship using your business profile and domain setup.'
            : 'Complete verification for your Organization using your company profile and corporate domain setup.',
        highlights:
          businessEntityType === 'sole'
            ? [
                {
                  icon: Briefcase,
                  title: 'Sole Proprietorship Profile',
                  desc: 'Confirm your business name and primary owner identity details.'
                },
                {
                  icon: Globe,
                  title: 'Domain & DNS Verification',
                  desc: 'Validate your business domain routing (MX, SPF, and DKIM) during business onboarding.'
                },
                {
                  icon: Shield,
                  title: 'Primary Owner Control',
                  desc: 'Establishes your primary account with full control over your business workspace.'
                }
              ]
            : [
                {
                  icon: Building,
                  title: 'Organization Profile',
                  desc: 'Confirm your organization name and primary administrator contact details.'
                },
                {
                  icon: Globe,
                  title: 'Corporate Domain & DNS Onboarding',
                  desc: 'Validate your organization domain records (MX, SPF, and DKIM) for business email delivery.'
                },
                {
                  icon: KeyRound,
                  title: 'Business ID Provisioning',
                  desc: 'Verified organizations receive a Business ID so secondary users can join the workspace.'
                }
              ],
        visualType: 'business_verification'
      },
      {
        id: 3,
        number: '03',
        title: 'Personal Details',
        shortTitle: 'Personal Details',
        description:
          'Provide the required personal details of the primary business account holder.',
        highlights: [
          {
            icon: User,
            title: 'Primary Account Holder',
            desc: 'Enter the first name, last name, and date of birth of the authorized owner or admin.'
          },
          {
            icon: Shield,
            title: 'Administrative Accountability',
            desc: 'Links verified personal identity with primary business account privileges.'
          },
          {
            icon: CheckCircle2,
            title: 'Protected Identity Records',
            desc: 'Stored securely under BETA enterprise privacy and encryption controls.'
          }
        ],
        visualType: 'personal_details',
        previewMeta: {
          heading: 'Primary Holder Details',
          subtitle: 'Enter the personal details of the primary account holder.',
          firstName: 'e.g., Rohan',
          lastName: 'e.g., Kapoor',
          dob: 'DD / MM / YYYY'
        }
      },
      {
        id: 4,
        number: '04',
        title: 'Choose Your Email Address',
        shortTitle: 'Choose Email',
        description:
          'Choose the required business email address for your primary corporate account.',
        highlights: [
          {
            icon: Mail,
            title: 'Primary Business Email',
            desc: 'Select the official email address for your primary business login and admin alerts.'
          },
          {
            icon: Globe,
            title: 'Domain-Aligned Identity',
            desc: 'Pairs cleanly with your verified corporate domain or @bnxmail.com address.'
          },
          {
            icon: RefreshCw,
            title: 'Availability Validation',
            desc: 'Ensures the chosen business email handle is unique across the platform.'
          }
        ],
        visualType: 'choose_email',
        previewMeta: {
          heading: 'Choose Business Email',
          subtitle: 'Select the primary business email address.',
          username: 'e.g., admin',
          domain: businessEntityType === 'organization' ? '@acme-enterprises.com' : '@bnxmail.com'
        }
      },
      {
        id: 5,
        number: '05',
        title: 'Mobile Number Verification',
        shortTitle: 'Mobile Verification',
        description:
          'Complete mobile number verification for the primary account holder using a one-time code.',
        highlights: [
          {
            icon: Smartphone,
            title: 'Primary Holder Mobile',
            desc: 'Register an active mobile number for verification and administrative security alerts.'
          },
          {
            icon: KeyRound,
            title: '6-Digit Verification Code',
            desc: 'Enter the SMS verification code to validate the mobile contact.'
          },
          {
            icon: Shield,
            title: 'High-Trust Recovery',
            desc: 'Protects business account recovery and sensitive administrative actions.'
          }
        ],
        visualType: 'mobile_verification',
        previewMeta: {
          heading: 'Mobile Number Verification',
          subtitle: 'Verify the primary holder’s mobile number.',
          phone: 'e.g., +91 98765 43210'
        }
      },
      {
        id: 6,
        number: '06',
        title: 'Create Password',
        shortTitle: 'Create Password',
        description:
          'Create and confirm a strong password to finalize your Primary Business Account setup.',
        highlights: [
          {
            icon: Lock,
            title: 'Enterprise-Strength Password',
            desc: 'Use a unique, high-entropy password with mixed characters, digits, and symbols.'
          },
          {
            icon: CheckCircle2,
            title: 'Password Confirmation',
            desc: 'Confirm the password entry matches before completing primary registration.'
          },
          {
            icon: Shield,
            title: 'Workspace Activation',
            desc: 'Unlocks your primary business dashboard, domain tools, and user provisioning.'
          }
        ],
        visualType: 'create_password',
        previewMeta: {
          heading: 'Create Business Password',
          subtitle: 'Create and confirm your primary business password.',
          ctaLabel: 'Create Primary Business Account'
        }
      }
    ];
  };

  const registrationSteps = getRegistrationSteps();
  const currentStep = registrationSteps.find((s) => s.id === activeStep) || registrationSteps[0];
  const nextRegistrationStep = registrationSteps.find((s) => s.id === currentStep.id + 1);
  const totalSteps = registrationSteps.length;

  const faqs = [
    {
      q: 'Do I need a separate account for BETA Careers, BNXMail, and B2Auth?',
      a: 'No. BETA employs an enterprise-grade Single Sign-On (SSO) infrastructure powered by B2Auth. A single registered account grants you unified access across BETA Careers, job application tracking, BNXMail, and all digital collaboration tools.'
    },
    {
      q: 'How do candidates check their interview schedule and job status?',
      a: 'Simply click "Sign In" using the exact email address you submitted on your job application. Once logged in, visit the Careers page or click your profile avatar to view real-time assessment scores, interview links, and HR updates.'
    },
    {
      q: 'What should I do if my session expires or I get logged out?',
      a: 'Sessions automatically renew safely in the background. If a session expires after extended inactivity, clicking "Sign In" will quickly re-authenticate you without data loss.'
    },
    {
      q: 'Is my personal data and resume information safe during login?',
      a: 'Yes. All authentication exchanges occur over SHA-256 encrypted OAuth 2.0 / OpenID standards. Credentials are never exposed to third-party endpoints or stored in plain text.'
    },
    {
      q: 'I forgot my password. How can I regain access?',
      a: 'On the B2Auth sign-in page, click "Forgot Password" below the password input field. Enter your verified email address to receive an instant, secure password reset link.'
    }
  ];

  const handleStartSignIn = () => {
    if (user) {
      if (user.role === 'ROLE_ADMIN') {
        navigate('/adminofcarrer');
      } else {
        navigate('/careers');
      }
    } else {
      redirectToSSO('/experience');
    }
  };

  return (
    <div className="experience-page min-h-screen bg-transparent relative pb-24 pt-6 text-slate-800">
      <style>{`
        .experience-glass-card {
          background: rgba(255, 255, 255, 0.88) !important;
          backdrop-filter: blur(14px) !important;
          border: 1px solid rgba(226, 232, 240, 0.9) !important;
          box-shadow: 0 10px 30px -5px rgba(0, 74, 173, 0.05), 0 4px 12px -2px rgba(15, 23, 42, 0.03) !important;
        }
        .experience-active-step {
          background: #ffffff !important;
          border-color: #004AAD !important;
          box-shadow: 0 12px 30px -4px rgba(0, 74, 173, 0.12) !important;
        }

        @keyframes heroWaveDriftOne {
          0% {
            transform: translate3d(-4%, 0%, 0) rotate(0deg) scale(1);
          }
          50% {
            transform: translate3d(4%, -3%, 0) rotate(2deg) scale(1.04);
          }
          100% {
            transform: translate3d(-2%, 2%, 0) rotate(-1deg) scale(1.01);
          }
        }

        @keyframes heroWaveDriftTwo {
          0% {
            transform: translate3d(3%, 2%, 0) rotate(0deg) scale(1);
          }
          50% {
            transform: translate3d(-4%, -2%, 0) rotate(-2.5deg) scale(1.05);
          }
          100% {
            transform: translate3d(2%, 0%, 0) rotate(1deg) scale(1.02);
          }
        }

        @keyframes heroWaveDriftThree {
          0% {
            transform: translate3d(0%, 0%, 0) scaleX(1) scaleY(1);
          }
          50% {
            transform: translate3d(-3%, -4%, 0) scaleX(1.06) scaleY(0.96);
          }
          100% {
            transform: translate3d(3%, 2%, 0) scaleX(0.98) scaleY(1.03);
          }
        }

        .hero-wave-layer {
          position: absolute;
          pointer-events: none;
          will-change: transform;
        }

        .hero-wave-1 {
          top: -18%;
          left: -12%;
          width: 72%;
          height: 68%;
          border-radius: 44% 56% 52% 48% / 48% 42% 58% 52%;
          background: radial-gradient(ellipse at 40% 45%, rgba(219, 234, 254, 0.52) 0%, rgba(239, 246, 255, 0.24) 55%, transparent 78%);
          animation: heroWaveDriftOne 20s ease-in-out infinite alternate;
        }

        .hero-wave-2 {
          top: 8%;
          right: -14%;
          width: 68%;
          height: 74%;
          border-radius: 55% 45% 42% 58% / 52% 56% 44% 48%;
          background: radial-gradient(ellipse at 60% 45%, rgba(191, 219, 254, 0.36) 0%, rgba(224, 239, 255, 0.18) 55%, transparent 78%);
          animation: heroWaveDriftTwo 24s ease-in-out infinite alternate;
        }

        .hero-wave-3 {
          bottom: -24%;
          left: -8%;
          width: 116%;
          height: 58%;
          border-radius: 52% 48% 0 0 / 72% 64% 0 0;
          background: linear-gradient(180deg, rgba(219, 234, 254, 0.28) 0%, rgba(239, 246, 255, 0.14) 52%, transparent 100%);
          animation: heroWaveDriftThree 18s ease-in-out infinite alternate;
        }

        .walkthrough-body-text {
          color: #475569 !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-wave-layer {
            animation: none !important;
            transform: none !important;
          }
          .hero-btn-arrow {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Hero Header Section */}
      <section className="relative overflow-hidden pt-8 sm:pt-12 pb-12">
        {/* Subtle Continuous Light-Blue Wave Gradient Layers */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="hero-wave-layer hero-wave-1" />
          <div className="hero-wave-layer hero-wave-2" />
          <div className="hero-wave-layer hero-wave-3" />
        </div>

        <motion.div
          variants={heroRootVariants}
          initial={prefersReducedMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
        >
          <motion.div
            variants={heroBadgeVariants}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#004AAD] text-xs font-bold uppercase tracking-wider mb-6 shadow-sm"
          >
            <Sparkles className="h-4 w-4 text-[#004AAD]" />
            <span>Interactive Onboarding & Login Guide</span>
          </motion.div>

          <motion.h1
            variants={heroHeadingContainerVariants}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-['Plus_Jakarta_Sans',sans-serif] max-w-4xl mx-auto leading-tight sm:leading-tight"
          >
            {heroHeadingWords.map((word, idx) => (
              <React.Fragment key={word.text}>
                <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                  <motion.span
                    variants={heroHeadingWordVariants}
                    className={`inline-block will-change-transform ${word.accent ? 'text-[#004AAD]' : ''}`}
                  >
                    {word.text}
                  </motion.span>
                </span>
                {idx < heroHeadingWords.length - 1 && ' '}
              </React.Fragment>
            ))}
          </motion.h1>

          <motion.p
            variants={heroDescContainerVariants}
            className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            {heroDescriptionLines.map((line, idx) => (
              <motion.span key={idx} variants={heroDescLineVariants} className="block will-change-transform">
                {line}
              </motion.span>
            ))}
          </motion.p>

          {/* Quick Action Buttons */}
          <motion.div
            variants={heroButtonsContainerVariants}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-2xl mx-auto"
          >
            <motion.div variants={heroLeftButtonVariants} className="w-full sm:w-auto will-change-transform">
              <button
                type="button"
                onClick={handleStartSignIn}
                className="group w-full sm:w-auto h-12 px-6 rounded-xl bg-[#004AAD] hover:bg-[#003A8C] active:bg-[#002D7A] border border-transparent text-white text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 shadow-xs hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD]/40 focus-visible:ring-offset-2 inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <LogIn className="h-4 w-4 shrink-0 text-blue-100" strokeWidth={1.9} />
                <span>{user ? 'Go to Your Dashboard' : 'Proceed to Sign In'}</span>
                <ArrowRight className="hero-btn-arrow h-4 w-4 shrink-0 text-blue-100 group-hover:text-white group-hover:translate-x-1 transition-[transform,color] duration-200 ease-out" strokeWidth={1.9} />
              </button>
            </motion.div>

            <motion.div variants={heroRightButtonVariants} className="w-full sm:w-auto will-change-transform">
              <a
                href="#steps-guide"
                className="group w-full sm:w-auto h-12 px-6 rounded-xl bg-white hover:bg-[#F4F8FF] active:bg-[#EAF2FF] border border-[#004AAD]/22 hover:border-[#004AAD]/45 text-[#0F172A] hover:text-[#004AAD] text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD]/35 focus-visible:ring-offset-2 inline-flex items-center justify-center gap-2"
              >
                <span>View Step-by-Step Guide</span>
                <ChevronDown className="hero-btn-arrow h-4 w-4 shrink-0 text-[#004AAD]/75 group-hover:text-[#004AAD] group-hover:translate-y-0.5 transition-[transform,color] duration-200 ease-out" strokeWidth={1.9} />
              </a>
            </motion.div>
          </motion.div>

          {/* Key Feature Badges */}
          <motion.div
            variants={heroCardsContainerVariants}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-5xl mx-auto text-left"
          >
            {[
              { icon: Shield, title: 'Zero Trust Security', desc: 'SHA-256 encrypted SSO' },
              { icon: Zap, title: '1-Click Access', desc: 'Unified single credentials' },
              { icon: UserCheck, title: 'Candidate Portal', desc: 'Live interview tracking' },
              { icon: Smartphone, title: 'Multi-Device Ready', desc: 'Desktop, mobile & tablet' }
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={heroCardItemVariants}
                className="h-full will-change-transform"
              >
                <motion.div
                  variants={heroCardInnerVariants}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -6,
                          transition: { type: 'spring', stiffness: 260, damping: 20 }
                        }
                  }
                  className="group h-full p-5 sm:p-6 rounded-xl bg-white/95 hover:bg-white border border-slate-200/90 hover:border-[#004AAD]/30 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_28px_-10px_rgba(0,74,173,0.16)] transition-[background-color,border-color,box-shadow] duration-300 flex flex-col items-start"
                >
                  <motion.div
                    variants={heroCardIconVariants}
                    className="h-10 w-10 rounded-lg bg-[#EFF6FF] group-hover:bg-[#E3EEFF] border border-[#004AAD]/12 group-hover:border-[#004AAD]/25 text-[#004AAD] flex items-center justify-center shrink-0 mb-4 transition-colors duration-200"
                  >
                    <feature.icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                  </motion.div>
                  <motion.div variants={heroCardContentVariants}>
                    <h3 className="text-[15px] font-semibold text-slate-900 leading-snug tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-slate-500 leading-relaxed">
                      {feature.desc}
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Account Creation Guide */}
      <section id="steps-guide" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            How to Create Your <span className="text-[#0052CC]">BETA Account</span>
          </h2>
          <p className="walkthrough-body-text mt-3 text-sm sm:text-base">
            Choose your account type and follow our step-by-step guide to create your BETA account.
          </p>
        </div>

        {/* Account Type Selection */}
        <div className="max-w-5xl mx-auto mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {accountTypes.map((type) => {
              const TypeIcon = type.icon;
              const isSelected = accountType === type.id;
              return (
                <motion.button
                  key={type.id}
                  type="button"
                  onClick={() => handleSelectAccountType(type.id)}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  aria-pressed={isSelected}
                  className={`relative text-left p-5 rounded-[16px] border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]/35 ${
                    isSelected
                      ? 'bg-[#F5F8FC] border-[#0052CC] ring-2 ring-[#0052CC]/15 shadow-[0_8px_24px_-12px_rgba(0,82,204,0.22)]'
                      : 'bg-white border-[#DCE5F2] hover:border-[#0052CC]/40 shadow-[0_2px_8px_-4px_rgba(15,23,42,0.05)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#0052CC] text-white'
                          : 'bg-[#EAF2FF] text-[#0052CC]'
                      }`}
                    >
                      <TypeIcon className="h-5 w-5" strokeWidth={1.9} />
                    </div>

                    <span
                      className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#0052CC] text-white'
                          : 'border border-[#DCE5F2] bg-white'
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#0F172A] tracking-tight">
                    {type.name}
                  </h3>
                  <p className="mt-1 text-[13px] text-slate-500 leading-relaxed">
                    {type.desc}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Business Sub-Type Selection */}
          <AnimatePresence initial={false}>
            {accountType === 'business' && (
              <motion.div
                key="business-subtype-selector"
                initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 rounded-[16px] bg-white border border-[#DCE5F2] p-4 sm:p-5 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.06)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3.5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#0052CC]">
                      Business Account Path
                    </span>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Select whether you are creating a Primary Account or joining with a Secondary Account.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {businessSubTypes.map((sub) => {
                    const SubIcon = sub.icon;
                    const isSubSelected = businessSubType === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => handleSelectBusinessSubType(sub.id)}
                        aria-pressed={isSubSelected}
                        className={`text-left p-4 rounded-[12px] border transition-all duration-200 cursor-pointer flex items-start gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]/35 ${
                          isSubSelected
                            ? 'bg-[#F5F8FC] border-[#0052CC] ring-1 ring-[#0052CC]/20'
                            : 'bg-[#F8FAFC] border-[#DCE5F2] hover:border-[#0052CC]/40 hover:bg-white'
                        }`}
                      >
                        <div
                          className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200 ${
                            isSubSelected
                              ? 'bg-[#0052CC] text-white'
                              : 'bg-[#EAF2FF] text-[#0052CC]'
                          }`}
                        >
                          <SubIcon className="h-4 w-4" strokeWidth={1.9} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#0F172A]">
                              {sub.name}
                            </span>
                            {isSubSelected && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0052CC]">
                                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                                <span>Selected</span>
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                            {sub.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dynamic Horizontal Step Progress Navigation */}
        <div role="navigation" aria-label="Account creation walkthrough steps" className="max-w-5xl mx-auto mb-8">
          <div className="bg-white/90 border border-[#DCE5F2] rounded-[16px] px-4 py-3.5 sm:px-6 sm:py-4 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)]">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between gap-3 lg:gap-0">
              {registrationSteps.map((s, idx) => {
                const isCurrent = currentStep.id === s.id;
                const isCompleted = currentStep.id > s.id;
                return (
                  <React.Fragment key={`${accountType}-${businessSubType}-${s.id}`}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(s.id)}
                      aria-current={isCurrent ? 'step' : undefined}
                      className="group inline-flex items-center gap-2 text-left rounded-xl px-1.5 py-1 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]/35 shrink-0"
                    >
                      <span
                        className={`h-7 w-7 sm:h-8 sm:w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors duration-200 ${
                          isCurrent
                            ? 'bg-[#0052CC] text-white shadow-xs'
                            : isCompleted
                              ? 'bg-[#EAF2FF] text-[#0052CC]'
                              : 'bg-[#E9EEF5] text-[#64748B] group-hover:bg-slate-200'
                        }`}
                      >
                        {isCompleted ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : s.number}
                      </span>
                      <span
                        className={`text-xs xl:text-[13px] whitespace-nowrap transition-colors duration-200 ${
                          isCurrent
                            ? 'font-bold text-[#0F172A]'
                            : isCompleted
                              ? 'font-semibold text-[#0F172A]'
                              : 'font-medium text-[#64748B] group-hover:text-[#0F172A]'
                        }`}
                      >
                        {s.shortTitle}
                      </span>
                    </button>

                    {idx < registrationSteps.length - 1 && (
                      <div
                        aria-hidden="true"
                        className={`hidden lg:block flex-1 min-w-[12px] h-px mx-2 transition-colors duration-200 ${
                          currentStep.id > s.id ? 'bg-[#0052CC]/45' : 'bg-[#DCE5F2]'
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Walkthrough Content Container */}
        <div className="max-w-5xl mx-auto rounded-[20px] bg-white border border-[#DCE5F2] shadow-[0_12px_40px_-14px_rgba(0,82,204,0.10),0_4px_16px_-4px_rgba(15,23,42,0.04)] relative overflow-hidden">
          {/* Top-right curved light-blue decorative shape */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 220"
            fill="none"
            className="pointer-events-none absolute top-0 right-0 w-44 sm:w-56 h-auto"
          >
            <path d="M78 0C106 58 148 92 260 112V0H78Z" fill="#EAF2FF" />
            <path d="M142 0C165 44 198 76 260 88V0H142Z" fill="#D6E6FD" fillOpacity="0.65" />
          </svg>

          {/* Bottom-left curved light-blue decorative shape */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 150"
            fill="none"
            className="pointer-events-none absolute bottom-0 left-0 w-56 sm:w-72 h-auto"
          >
            <path d="M0 44C74 44 138 78 214 150H0V44Z" fill="#D9E8FE" fillOpacity="0.7" />
            <path d="M0 78C86 78 168 106 290 150H0V78Z" fill="#EAF2FF" />
          </svg>

          <div className="relative z-10 p-6 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${accountType}-${businessSubType}-${currentStep.id}-${currentStep.visualType === 'business_verification' ? businessEntityType : ''}`}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center lg:min-h-[430px]"
              >
                {/* Left Section: Step Instructions */}
                <div className="lg:col-span-6 lg:pr-10 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EAF2FF] text-[#0052CC] text-[11px] font-bold uppercase tracking-[0.06em]">
                      STEP {currentStep.id} OF {totalSteps}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {accountType === 'private' && 'Private Account'}
                      {accountType === 'child' && 'Child Account'}
                      {accountType === 'business' && (businessSubType === 'primary' ? 'Primary Business Account' : 'Secondary Business Account')}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl sm:text-[30px] font-bold text-[#0F172A] tracking-tight leading-tight">
                    {currentStep.title}
                  </h3>

                  <p className="walkthrough-body-text mt-2.5 text-[15px] leading-relaxed">
                    {currentStep.description}
                  </p>

                  <div className="mt-7 space-y-5">
                    {currentStep.highlights.map((item, idx) => {
                      const HighlightIcon = item.icon;
                      return (
                        <div key={idx} className="flex items-start gap-3.5">
                          <div className="h-10 w-10 rounded-full bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0 mt-0.5">
                            <HighlightIcon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                          </div>
                          <div>
                            <h4 className="text-[15px] font-semibold text-[#0F172A] leading-snug">
                              {item.title}
                            </h4>
                            <p className="walkthrough-body-text mt-0.5 text-[13px] leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Section: Light-Themed Registration Preview */}
                <div className="lg:col-span-6 lg:pl-10 lg:border-l lg:border-[#DCE5F2] flex items-center">
                  <div className="w-full rounded-[16px] bg-white border border-[#E6EDF7] shadow-[0_10px_35px_-10px_rgba(15,23,42,0.08)] p-6 sm:p-7">
                    {/* Preview: Personal / Child Details */}
                    {currentStep.visualType === 'personal_details' && (
                      <div>
                        <div className="flex items-start gap-3.5 mb-6">
                          <div className="h-12 w-12 rounded-xl bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0">
                            <User className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                              {currentStep.previewMeta.heading}
                            </h4>
                            <p className="walkthrough-body-text mt-0.5 text-[13px]">
                              {currentStep.previewMeta.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                                First Name
                              </span>
                              <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center text-sm text-[#64748B]">
                                <span className="truncate">{currentStep.previewMeta.firstName}</span>
                              </div>
                            </div>
                            <div>
                              <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                                Last Name
                              </span>
                              <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center text-sm text-[#64748B]">
                                <span className="truncate">{currentStep.previewMeta.lastName}</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Date of Birth
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center text-sm text-[#64748B]">
                              <span>{currentStep.previewMeta.dob}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="w-full h-11 rounded-[12px] bg-[#0052CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-default mt-1"
                          >
                            <span>Continue</span>
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Preview: Parent Verification (Child Step 2) */}
                    {currentStep.visualType === 'parent_verification' && (
                      <div>
                        <div className="flex items-start gap-3.5 mb-5">
                          <div className="h-12 w-12 rounded-xl bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0">
                            <Shield className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                              Parent Verification
                            </h4>
                            <p className="walkthrough-body-text mt-0.5 text-[13px]">
                              A verification code will be sent to the parent’s BNXmail account.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Parent’s BNXmail Email Address
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center gap-2.5 text-sm">
                              <Mail className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                              <span className="truncate text-[#64748B]">e.g., parent@bnxmail.com</span>
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[13px] font-semibold text-[#0F172A]">
                                Parent Verification Code
                              </span>
                              <span className="text-[11px] font-semibold text-[#0052CC]">
                                Sent to parent BNXmail
                              </span>
                            </div>
                            <div className="grid grid-cols-6 gap-2">
                              {['6', '3', '9', '1', '4', '8'].map((digit, idx) => (
                                <div
                                  key={idx}
                                  className="h-11 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] text-[#0F172A] font-mono text-sm font-bold flex items-center justify-center"
                                >
                                  {digit}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 rounded-[10px] bg-[#F5F8FC] border border-[#DCE5F2] text-xs text-[#0F172A] flex items-start gap-2">
                            <Shield className="h-4 w-4 text-[#0052CC] shrink-0 mt-0.5" strokeWidth={2} />
                            <span>Parental verification is required before continuing.</span>
                          </div>

                          <button
                            type="button"
                            className="w-full h-11 rounded-[12px] bg-[#0052CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-default"
                          >
                            <span>Verify Parent Approval</span>
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Preview: Choose Email Address */}
                    {currentStep.visualType === 'choose_email' && (
                      <div>
                        <div className="flex items-start gap-3.5 mb-6">
                          <div className="h-12 w-12 rounded-xl bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0">
                            <Mail className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                              {currentStep.previewMeta.heading}
                            </h4>
                            <p className="walkthrough-body-text mt-0.5 text-[13px]">
                              {currentStep.previewMeta.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Email Address
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center justify-between gap-2 text-sm">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Mail className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                                <span className="truncate text-[#64748B]">
                                  {currentStep.previewMeta.username}
                                </span>
                              </div>
                              <span className="text-xs font-semibold text-[#0052CC] bg-[#EAF2FF] px-2.5 py-1 rounded-md shrink-0">
                                {currentStep.previewMeta.domain}
                              </span>
                            </div>
                          </div>

                          <div className="p-3 rounded-[10px] bg-[#F5F8FC] border border-[#DCE5F2] flex items-center justify-between text-xs">
                            <span className="text-[#475569] font-medium">Address Availability</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-[#0052CC]">
                              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />
                              <span>Available</span>
                            </span>
                          </div>

                          <button
                            type="button"
                            className="w-full h-11 rounded-[12px] bg-[#0052CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-default"
                          >
                            <span>Continue</span>
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Preview: Mobile Number Verification */}
                    {currentStep.visualType === 'mobile_verification' && (
                      <div>
                        <div className="flex items-start gap-3.5 mb-5">
                          <div className="h-12 w-12 rounded-xl bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0">
                            <Smartphone className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                              {currentStep.previewMeta.heading}
                            </h4>
                            <p className="walkthrough-body-text mt-0.5 text-[13px]">
                              {currentStep.previewMeta.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Mobile Number
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center justify-between gap-2 text-sm">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Smartphone className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                                <span className="truncate text-[#64748B]">{currentStep.previewMeta.phone}</span>
                              </div>
                              <span className="text-[11px] font-semibold text-[#0052CC] shrink-0">
                                Send Code
                              </span>
                            </div>
                          </div>

                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Verification Code
                            </span>
                            <div className="grid grid-cols-6 gap-2">
                              {['4', '8', '2', '9', '1', '5'].map((digit, idx) => (
                                <div
                                  key={idx}
                                  className="h-11 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] text-[#0F172A] font-mono text-sm font-bold flex items-center justify-center"
                                >
                                  {digit}
                                </div>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            className="w-full h-11 rounded-[12px] bg-[#0052CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-default"
                          >
                            <span>Verify Mobile Number</span>
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Preview: Create Password */}
                    {currentStep.visualType === 'create_password' && (
                      <div>
                        <div className="flex items-start gap-3.5 mb-5">
                          <div className="h-12 w-12 rounded-xl bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0">
                            <Lock className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                              {currentStep.previewMeta.heading}
                            </h4>
                            <p className="walkthrough-body-text mt-0.5 text-[13px]">
                              {currentStep.previewMeta.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Password
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center justify-between gap-2 text-sm">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Lock className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                                <span className={showCreatePassword ? 'font-mono text-xs text-[#0F172A]' : 'text-[#64748B]'}>
                                  {showCreatePassword ? '••••••••••••' : 'Create a strong password'}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setShowCreatePassword((prev) => !prev)}
                                aria-label={showCreatePassword ? 'Hide password preview' : 'Show password preview'}
                                className="text-[#475569] hover:text-[#0F172A] p-1 rounded-md cursor-pointer"
                              >
                                {showCreatePassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                          </div>

                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Confirm Password
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center justify-between gap-2 text-sm">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Lock className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                                <span className={showConfirmPassword ? 'font-mono text-xs text-[#0F172A]' : 'text-[#64748B]'}>
                                  {showConfirmPassword ? '••••••••••••' : 'Re-enter your password'}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                aria-label={showConfirmPassword ? 'Hide confirm password preview' : 'Show confirm password preview'}
                                className="text-[#475569] hover:text-[#0F172A] p-1 rounded-md cursor-pointer"
                              >
                                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="w-full h-11 rounded-[12px] bg-[#0052CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-default"
                          >
                            <span>{currentStep.previewMeta.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Preview: Business Type Selection (Primary Business Step 1) */}
                    {currentStep.visualType === 'business_type' && (
                      <div>
                        <div className="flex items-start gap-3.5 mb-5">
                          <div className="h-12 w-12 rounded-xl bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0">
                            <Building className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                              Choose Business Type
                            </h4>
                            <p className="walkthrough-body-text mt-0.5 text-[13px]">
                              Select your business structure to preview its verification step.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {[
                            {
                              id: 'sole',
                              title: 'Sole Proprietorship',
                              desc: 'Individual business owner or independent trader',
                              icon: Briefcase
                            },
                            {
                              id: 'organization',
                              title: 'Organization',
                              desc: 'Registered company, corporate team, or enterprise',
                              icon: Building
                            }
                          ].map((entity) => {
                            const EntityIcon = entity.icon;
                            const isEntitySelected = businessEntityType === entity.id;
                            return (
                              <button
                                key={entity.id}
                                type="button"
                                onClick={() => setBusinessEntityType(entity.id)}
                                aria-pressed={isEntitySelected}
                                className={`w-full text-left p-4 rounded-[12px] border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                                  isEntitySelected
                                    ? 'bg-[#F5F8FC] border-[#0052CC] ring-1 ring-[#0052CC]/20'
                                    : 'bg-[#F8FAFC] border-[#DCE5F2] hover:border-[#0052CC]/40'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div
                                    className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
                                      isEntitySelected ? 'bg-[#0052CC] text-white' : 'bg-[#EAF2FF] text-[#0052CC]'
                                    }`}
                                  >
                                    <EntityIcon className="h-4 w-4" strokeWidth={1.9} />
                                  </div>
                                  <div className="min-w-0">
                                    <span className="block text-sm font-bold text-[#0F172A]">
                                      {entity.title}
                                    </span>
                                    <span className="block text-xs text-[#64748B] truncate">
                                      {entity.desc}
                                    </span>
                                  </div>
                                </div>
                                <span
                                  className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                                    isEntitySelected ? 'bg-[#0052CC] text-white' : 'border border-[#DCE5F2] bg-white'
                                  }`}
                                >
                                  {isEntitySelected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Preview: Business Verification (Primary Business Step 2) */}
                    {currentStep.visualType === 'business_verification' && (
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <div className="flex items-start gap-3">
                            <div className="h-11 w-11 rounded-xl bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0">
                              <Shield className="h-5 w-5" strokeWidth={1.9} />
                            </div>
                            <div>
                              <h4 className="text-base font-bold text-[#0F172A] tracking-tight leading-snug">
                                {businessEntityType === 'sole' ? 'Sole Proprietorship Verification' : 'Organization Verification'}
                              </h4>
                              <p className="walkthrough-body-text mt-0.5 text-xs">
                                Required business details & domain check
                              </p>
                            </div>
                          </div>

                          <div className="inline-flex rounded-lg bg-[#F5F8FC] border border-[#DCE5F2] p-0.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setBusinessEntityType('sole')}
                              className={`px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                                businessEntityType === 'sole' ? 'bg-[#0052CC] text-white' : 'text-[#64748B]'
                              }`}
                            >
                              Sole Prop.
                            </button>
                            <button
                              type="button"
                              onClick={() => setBusinessEntityType('organization')}
                              className={`px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                                businessEntityType === 'organization' ? 'bg-[#0052CC] text-white' : 'text-[#64748B]'
                              }`}
                            >
                              Org
                            </button>
                          </div>
                        </div>

                        <div className="space-y-3.5">
                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              {businessEntityType === 'sole' ? 'Business / Trade Name' : 'Organization Name'}
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center gap-2.5 text-sm text-[#64748B]">
                              <Building className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                              <span className="truncate">
                                {businessEntityType === 'sole' ? 'e.g., Studio Apex' : 'e.g., Acme Enterprises'}
                              </span>
                            </div>
                          </div>

                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Business Domain (DNS Onboarding)
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center justify-between gap-2 text-sm text-[#64748B]">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Globe className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                                <span className="truncate">
                                  {businessEntityType === 'sole' ? 'e.g., studioapex.com' : 'e.g., acme-enterprises.com'}
                                </span>
                              </div>
                              <span className="text-[11px] font-semibold text-[#0052CC] shrink-0">
                                MX / SPF / DKIM
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="w-full h-11 rounded-[12px] bg-[#0052CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-default"
                          >
                            <span>
                              {businessEntityType === 'sole' ? 'Verify Sole Proprietorship' : 'Verify Organization'}
                            </span>
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Preview: Secondary Business Step 1 - Personal Name */}
                    {currentStep.visualType === 'secondary_name' && (
                      <div>
                        <div className="flex items-start gap-3.5 mb-6">
                          <div className="h-12 w-12 rounded-xl bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0">
                            <User className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                              Personal Name
                            </h4>
                            <p className="walkthrough-body-text mt-0.5 text-[13px]">
                              Enter your name to join an existing business account.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Your Name
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center gap-2.5 text-sm text-[#64748B]">
                              <User className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                              <span className="truncate">e.g., Priya Menon</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="w-full h-11 rounded-[12px] bg-[#0052CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-default"
                          >
                            <span>Continue to Business Details</span>
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Preview: Secondary Business Step 2 - Business Details */}
                    {currentStep.visualType === 'secondary_business' && (
                      <div>
                        <div className="flex items-start gap-3.5 mb-5">
                          <div className="h-12 w-12 rounded-xl bg-[#EAF2FF] text-[#0052CC] flex items-center justify-center shrink-0">
                            <Building className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                              Business Details
                            </h4>
                            <p className="walkthrough-body-text mt-0.5 text-[13px]">
                              Enter your organization’s Business Name and Business ID.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Business Name
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center gap-2.5 text-sm text-[#64748B]">
                              <Building className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                              <span className="truncate">e.g., Acme Enterprises</span>
                            </div>
                          </div>

                          <div>
                            <span className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                              Business ID
                            </span>
                            <div className="w-full h-11 px-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#DCE5F2] flex items-center gap-2.5 text-sm text-[#64748B]">
                              <KeyRound className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                              <span className="truncate font-mono text-xs">e.g., BUS-482910</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="w-full h-11 rounded-[12px] bg-[#0052CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-default"
                          >
                            <span>Complete Secondary Setup</span>
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Navigation Outside Main Container */}
        <div className="max-w-5xl mx-auto mt-6 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {currentStep.id > 1 ? (
            <button
              type="button"
              onClick={() => setActiveStep(currentStep.id - 1)}
              className="h-11 px-5 rounded-[12px] bg-white hover:bg-[#F5F8FC] border border-[#DCE5F2] hover:border-[#0052CC]/35 text-[#0052CC] text-sm font-semibold transition-colors duration-200 shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]/30"
            >
              <ArrowLeft className="h-4 w-4 text-[#0052CC]" strokeWidth={2} />
              <span>Previous Step</span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {currentStep.id < totalSteps && nextRegistrationStep ? (
            <button
              type="button"
              onClick={() => setActiveStep(currentStep.id + 1)}
              className="h-11 px-6 rounded-[12px] bg-[#0052CC] hover:bg-[#0043A8] border border-transparent text-white text-sm font-semibold transition-colors duration-200 shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]/40 focus-visible:ring-offset-2"
            >
              <span>Next: {nextRegistrationStep.shortTitle}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStartSignIn}
              className="h-11 px-6 rounded-[12px] bg-[#0052CC] hover:bg-[#0043A8] border border-transparent text-white text-sm font-semibold transition-colors duration-200 shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]/40 focus-visible:ring-offset-2"
            >
              <LogIn className="h-4 w-4" strokeWidth={2} />
              <span>{user ? 'Go to Your Dashboard' : 'Proceed to Sign In'}</span>
            </button>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* NEW SECTION: BNX Mail Interactive Login Guide */}
      {/* ========================================================================= */}
      <section id="bnx-mail-guide" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 border-t border-slate-200/80 mt-6">
        
        {/* BNX Mail Section Introduction Banner */}
        <div className="experience-glass-card rounded-3xl p-8 sm:p-10 mb-12 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border border-blue-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-100 text-[#004AAD] text-xs font-extrabold uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5 text-[#004AAD]" />
                  <span>Official Platform Guide</span>
                </span>
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                  <Shield className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Real-Time Collaborative Email</span>
                </span>
              </div>

              <div className="flex items-center space-x-4 pt-1">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-white border border-slate-200 p-2 shadow-sm flex items-center justify-center shrink-0">
                  <img src="/bnx_mail_logo.png" alt="BNX Mail" className="h-full w-full object-contain" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight font-['Plus_Jakarta_Sans',sans-serif]">
                    BNX Mail <span className="text-[#004AAD]">Login Guide</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
                    Next-Generation Corporate & Personal Email Communication Platform
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-3xl">
                BNX Mail is BETA’s unified enterprise webmail platform engineered for real-time synchronization, enterprise domain protection, and seamless multi-mailbox collaboration. Depending on your organization role, you will log in through one of two distinct account pathways: a delegated <strong>Child Account</strong> or an administrative <strong>Business Account</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#interactive-bnx-guide"
                  className="px-6 py-2.5 rounded-full bg-[#004AAD] hover:bg-[#003882] text-white text-xs sm:text-sm font-bold transition flex items-center space-x-2 shadow-sm"
                >
                  <Mail className="h-4 w-4" />
                  <span>Explore Login Guide</span>
                  <ChevronDown className="h-4 w-4" />
                </a>

                <a
                  href="https://www.bnxmail.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs sm:text-sm font-bold transition flex items-center space-x-2 shadow-xs"
                >
                  <span>Launch BNX Mail Web App</span>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Quick Stats / Highlights Box */}
            <div className="lg:col-span-4 bg-white/90 border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
                Supported Account Archetypes
              </h3>

              <div className="space-y-3">
                <div
                  onClick={() => { setBnxAccountType('child'); setBnxStep(1); }}
                  className={`p-3 rounded-xl border transition cursor-pointer flex items-start space-x-3 ${
                    bnxAccountType === 'child'
                      ? 'bg-blue-50/80 border-blue-200 shadow-xs'
                      : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/60'
                  }`}
                >
                  <div className="h-8 w-8 rounded-lg bg-blue-100 text-[#004AAD] flex items-center justify-center shrink-0 mt-0.5">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Child Account Login</p>
                    <p className="text-[11px] text-slate-500">For individual staff & personal sub-mailboxes</p>
                  </div>
                </div>

                <div
                  onClick={() => { setBnxAccountType('business'); setBnxStep(1); }}
                  className={`p-3 rounded-xl border transition cursor-pointer flex items-start space-x-3 ${
                    bnxAccountType === 'business'
                      ? 'bg-indigo-50/80 border-indigo-200 shadow-xs'
                      : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/60'
                  }`}
                >
                  <div className="h-8 w-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Building className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Business Account Login</p>
                    <p className="text-[11px] text-slate-500">For company owners, IT admins & domain leads</p>
                  </div>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 text-center font-medium">
                Click an account tier above to immediately load its tailored walkthrough.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Account Type Selector Tabs */}
        <div id="interactive-bnx-guide" className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Step-by-Step Login Instructions
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Select your account classification to inspect required credentials, visual screens, and post-login redirection.
          </p>

          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200 mt-6 shadow-inner">
            <button
              onClick={() => { setBnxAccountType('child'); setBnxStep(1); }}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition duration-200 cursor-pointer border-none ${
                bnxAccountType === 'child'
                  ? 'bg-white text-[#004AAD] shadow-sm'
                  : 'bg-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="h-4 w-4" />
              <span>A. Child Account Login</span>
            </button>

            <button
              onClick={() => { setBnxAccountType('business'); setBnxStep(1); }}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition duration-200 cursor-pointer border-none ${
                bnxAccountType === 'business'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'bg-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building className="h-4 w-4" />
              <span>B. Business Account Login</span>
            </button>
          </div>
        </div>

        {/* Dynamic Step Progress Indicator Bar */}
        {(() => {
          const currentDataset = bnxAccountType === 'child' ? bnxChildSteps : bnxBusinessSteps;
          const currentStepObj = currentDataset.find(s => s.id === bnxStep) || currentDataset[0];
          const progressPercent = (bnxStep / currentDataset.length) * 100;

          return (
            <div className="space-y-6">
              {/* Step Navigation Pill Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 max-w-5xl mx-auto">
                {currentDataset.map((s) => {
                  const isCurrent = bnxStep === s.id;
                  const isPast = bnxStep > s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setBnxStep(s.id)}
                      className={`p-3 sm:p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer border flex flex-col justify-between ${
                        isCurrent
                          ? 'bg-white border-[#004AAD] shadow-md scale-[1.02]'
                          : isPast
                          ? 'bg-slate-50/90 border-slate-200 text-slate-700 hover:bg-white'
                          : 'bg-white/60 border-slate-200 text-slate-400 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-[11px] font-black px-2 py-0.5 rounded-full ${
                            isCurrent
                              ? 'bg-[#004AAD] text-white'
                              : isPast
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          Step {s.number}
                        </span>
                        {isPast && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                      </div>
                      <p className={`text-xs sm:text-sm font-bold truncate ${isCurrent ? 'text-[#004AAD]' : 'text-slate-800'}`}>
                        {s.shortTitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Progress Line */}
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold mb-1.5 px-1">
                  <span>{bnxAccountType === 'child' ? 'Child Account Workflow' : 'Business Account Workflow'}</span>
                  <span>Step {bnxStep} of 4 ({Math.round(progressPercent)}% Completed)</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200/80 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#004AAD] to-blue-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                  />
                </div>
              </div>

              {/* Main Interactive Step Card */}
              <div className="experience-glass-card rounded-3xl p-6 sm:p-8 lg:p-10 transition-all duration-300 max-w-5xl mx-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${bnxAccountType}-${bnxStep}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    {/* Left Column: Instructions & Credentials */}
                    <div className="lg:col-span-7 space-y-6 text-left">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-[#004AAD] border border-blue-200">
                          {bnxAccountType === 'child' ? 'Child Account Login' : 'Business Account Login'}
                        </span>
                        <span className="text-xs text-slate-400 font-semibold">
                          Step {currentStepObj.number} of 04
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                          {currentStepObj.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium">
                          {currentStepObj.subtitle}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                        {currentStepObj.description}
                      </p>

                      {/* Required Credentials Box */}
                      <div className="bg-slate-50/80 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                          <span>Required Login Credentials & Formats</span>
                          <KeyRound className="h-3.5 w-3.5 text-[#004AAD]" />
                        </p>

                        <div className="space-y-2">
                          {currentStepObj.credentials.map((cred, idx) => (
                            <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/80 text-xs gap-2">
                              <div>
                                <span className="font-bold text-slate-800 block sm:inline mr-2">{cred.label}:</span>
                                <code className="bg-blue-50 text-[#004AAD] px-2 py-0.5 rounded font-mono font-semibold">
                                  {cred.value}
                                </code>
                              </div>
                              <span className="text-[11px] text-slate-400 font-medium">{cred.hint}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Key Operational Guidelines */}
                      <div className="space-y-2 pt-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Essential Notes & Safeguards
                        </p>
                        {currentStepObj.keyNotes.map((note, idx) => (
                          <div key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{note}</span>
                          </div>
                        ))}
                      </div>

                      {/* Next Steps Highlight */}
                      <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 flex items-center space-x-2.5 text-xs text-blue-900 font-medium">
                        <ArrowRight className="h-4 w-4 text-[#004AAD] shrink-0" />
                        <span><strong>Next step:</strong> {currentStepObj.nextSteps}</span>
                      </div>

                      {/* Navigation Buttons */}
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        {bnxStep < 4 ? (
                          <button
                            onClick={() => setBnxStep(prev => Math.min(prev + 1, 4))}
                            className="px-6 py-2.5 rounded-full bg-[#004AAD] hover:bg-[#003882] text-white text-xs sm:text-sm font-bold transition flex items-center space-x-2 cursor-pointer border-none shadow-sm"
                          >
                            <span>Next: Step {bnxStep + 1}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <a
                            href="https://www.bnxmail.com/login"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition flex items-center space-x-2 cursor-pointer shadow-sm text-white"
                          >
                            <LogIn className="h-3.5 w-3.5" />
                            <span>Open BNX Mail Login</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}

                        {bnxStep > 1 && (
                          <button
                            onClick={() => setBnxStep(prev => Math.max(prev - 1, 1))}
                            className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition cursor-pointer border-none"
                          >
                            Previous Step
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Visual Mockup of the BNX Mail UI */}
                    <div className="lg:col-span-5">
                      <div className="rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden text-slate-800 text-left">
                        {/* Browser Chrome Header */}
                        <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
                          <div className="flex items-center space-x-1.5">
                            <div className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                            <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                          </div>
                          <div className="bg-white px-3 py-1 rounded-md text-[10px] font-mono text-slate-500 border border-slate-200/80 truncate max-w-[200px]">
                            {bnxAccountType === 'child' && bnxStep < 4 && 'https://www.bnxmail.com/login'}
                            {bnxAccountType === 'child' && bnxStep === 4 && 'https://www.bnxmail.com/inbox'}
                            {bnxAccountType === 'business' && bnxStep < 3 && 'https://www.bnxmail.com/login'}
                            {bnxAccountType === 'business' && bnxStep === 3 && 'https://www.bnxmail.com/signup/business-onboarding'}
                            {bnxAccountType === 'business' && bnxStep === 4 && 'https://www.bnxmail.com/inbox?mode=all'}
                          </div>
                          <Lock className="h-3 w-3 text-emerald-600" />
                        </div>

                        {/* Interactive Screen Content Based on ScreenType */}
                        <div className="p-6 bg-slate-50/50">
                          {/* Child Step 1: Portal & Email Input */}
                          {currentStepObj.screenType === 'child_step1' && (
                            <div className="space-y-4">
                              <div className="text-center space-y-1">
                                <img src="/bnx_mail_logo.png" alt="BNX" className="h-12 w-auto mx-auto object-contain" />
                                <h4 className="text-base font-extrabold text-slate-900">Welcome Back</h4>
                                <p className="text-xs text-slate-500">Securely access your BNX Mail account</p>
                              </div>

                              <div className="space-y-3 pt-2">
                                <div>
                                  <label className="text-xs font-bold text-slate-700 block mb-1">Email Address</label>
                                  <div className="px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#004AAD] text-xs font-mono text-slate-800 shadow-xs flex items-center justify-between">
                                    <span>alex.turner@bnxmail.com</span>
                                    <span className="text-[10px] bg-blue-100 text-[#004AAD] px-1.5 py-0.5 rounded font-sans font-bold">Auto-completed</span>
                                  </div>
                                </div>

                                <div>
                                  <label className="text-xs font-bold text-slate-400 block mb-1">Password</label>
                                  <div className="px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono text-slate-400">
                                    ••••••••••••
                                  </div>
                                </div>

                                <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-100 text-[11px] text-blue-800">
                                  💡 <strong>Child Account tip:</strong> You can enter just your username; the system will append @bnxmail.com automatically.
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Child Step 2: Password & Stay Signed In */}
                          {currentStepObj.screenType === 'child_step2' && (
                            <div className="space-y-4">
                              <div className="text-center space-y-1">
                                <img src="/bnx_mail_logo.png" alt="BNX" className="h-12 w-auto mx-auto object-contain" />
                                <h4 className="text-base font-extrabold text-slate-900">Password Entry</h4>
                                <p className="text-xs text-slate-500">alex.turner@bnxmail.com</p>
                              </div>

                              <div className="space-y-3 pt-1">
                                <div>
                                  <label className="text-xs font-bold text-slate-700 block mb-1">Password</label>
                                  <div className="px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#004AAD] text-xs font-mono text-slate-800 flex items-center justify-between shadow-xs">
                                    <span>P@ssw0rd2026!Secure</span>
                                    <span className="text-slate-400 text-xs font-semibold">Hide</span>
                                  </div>
                                </div>

                                <div className="flex items-center justify-between text-xs">
                                  <label className="flex items-center space-x-2 text-slate-700 cursor-pointer">
                                    <input type="checkbox" defaultChecked className="rounded text-[#004AAD] focus:ring-blue-500 h-3.5 w-3.5" />
                                    <span>Stay signed in</span>
                                  </label>
                                  <span className="text-[#004AAD] font-bold hover:underline cursor-pointer">Forgot password?</span>
                                </div>

                                <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md cursor-default">
                                  Sign In →
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Child Step 3: Two-Factor Prompt */}
                          {currentStepObj.screenType === 'child_step3' && (
                            <div className="space-y-4 text-center py-2">
                              <div className="h-12 w-12 rounded-2xl bg-blue-100 text-[#004AAD] flex items-center justify-center mx-auto">
                                <Shield className="h-6 w-6" />
                              </div>

                              <div className="space-y-1">
                                <h4 className="text-base font-extrabold text-slate-900">Two-Factor Authentication</h4>
                                <p className="text-xs text-slate-500">Enter the 6-digit code from your Authenticator app</p>
                              </div>

                              <div className="flex justify-center space-x-2 py-2">
                                {['5', '8', '2', '9', '1', '4'].map((digit, i) => (
                                  <div key={i} className="h-10 w-8 rounded-lg bg-white border-2 border-blue-400 text-slate-900 font-mono text-sm font-bold flex items-center justify-center shadow-xs">
                                    {digit}
                                  </div>
                                ))}
                              </div>

                              <div className="text-[11px] text-slate-500 space-y-1">
                                <p className="text-[#004AAD] font-bold cursor-pointer hover:underline">Use Backup Recovery Code</p>
                                <p className="text-slate-400">Codes cycle every 30 seconds</p>
                              </div>
                            </div>
                          )}

                          {/* Child Step 4: Inbox Redirection */}
                          {currentStepObj.screenType === 'child_step4' && (
                            <div className="space-y-3">
                              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs">
                                <div className="flex items-center space-x-2">
                                  <div className="h-7 w-7 rounded-lg bg-[#004AAD] text-white flex items-center justify-center font-bold text-xs">
                                    AT
                                  </div>
                                  <div>
                                    <p className="font-bold text-slate-800 leading-tight">alex.turner@bnxmail.com</p>
                                    <span className="text-[10px] text-emerald-600 font-bold">Child Mailbox Active</span>
                                  </div>
                                </div>
                                <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Online</span>
                              </div>

                              <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2">
                                <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-2">
                                  <span className="font-bold text-[#004AAD] flex items-center gap-1.5">
                                    <Inbox className="h-3.5 w-3.5" />
                                    Inbox
                                  </span>
                                  <span className="bg-blue-100 text-[#004AAD] text-[10px] px-1.5 py-0.2 rounded font-bold">3 New</span>
                                </div>

                                <div className="space-y-1 text-xs">
                                  <div className="p-1.5 rounded bg-blue-50/60 font-semibold text-slate-800 flex justify-between">
                                    <span className="truncate">HR Team • Welcome to BNX</span>
                                    <span className="text-slate-400 text-[10px] shrink-0">10:45 AM</span>
                                  </div>
                                  <div className="p-1.5 rounded bg-slate-50 text-slate-600 flex justify-between">
                                    <span className="truncate">IT Support • Security Policy</span>
                                    <span className="text-slate-400 text-[10px] shrink-0">Yesterday</span>
                                  </div>
                                </div>
                              </div>

                              <p className="text-[10px] text-center text-slate-400">
                                Next steps: Read messages, compose with rich formatting, and manage personal tags.
                              </p>
                            </div>
                          )}

                          {/* Business Step 1: Corporate Domain Address */}
                          {currentStepObj.screenType === 'business_step1' && (
                            <div className="space-y-4">
                              <div className="text-center space-y-1">
                                <img src="/bnx_mail_logo.png" alt="BNX" className="h-12 w-auto mx-auto object-contain" />
                                <h4 className="text-base font-extrabold text-slate-900">Organization Login</h4>
                                <span className="inline-block bg-indigo-50 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full font-extrabold uppercase">
                                  Enterprise Gateway
                                </span>
                              </div>

                              <div className="space-y-3 pt-1">
                                <div>
                                  <label className="text-xs font-bold text-slate-700 block mb-1">Corporate Admin Email</label>
                                  <div className="px-3.5 py-2.5 rounded-xl bg-white border-2 border-indigo-600 text-xs font-mono text-slate-800 shadow-xs flex items-center justify-between">
                                    <span>admin@acme-enterprises.com</span>
                                    <Globe className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                                  </div>
                                </div>

                                <div>
                                  <label className="text-xs font-bold text-slate-400 block mb-1">Master Password</label>
                                  <div className="px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono text-slate-400">
                                    ••••••••••••••••
                                  </div>
                                </div>

                                <div className="p-2.5 rounded-lg bg-indigo-50 border border-indigo-100 text-[11px] text-indigo-900">
                                  🏢 <strong>Corporate Domain:</strong> Business accounts support custom domain records and organization-wide admin authentication.
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Business Step 2: Admin MFA Security */}
                          {currentStepObj.screenType === 'business_step2' && (
                            <div className="space-y-4 text-center py-2">
                              <div className="h-12 w-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto">
                                <Shield className="h-6 w-6" />
                              </div>

                              <div className="space-y-1">
                                <h4 className="text-base font-extrabold text-slate-900">Admin Security Verification</h4>
                                <p className="text-xs text-slate-500">Mandatory hardware or Authenticator TOTP token</p>
                              </div>

                              <div className="flex justify-center space-x-2 py-2">
                                {['7', '1', '9', '3', '8', '4'].map((digit, i) => (
                                  <div key={i} className="h-10 w-8 rounded-lg bg-white border-2 border-indigo-500 text-slate-900 font-mono text-sm font-bold flex items-center justify-center shadow-xs">
                                    {digit}
                                  </div>
                                ))}
                              </div>

                              <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 font-semibold flex items-center justify-center gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                                <span>Administrative Token Verified (TLS 1.3)</span>
                              </div>
                            </div>
                          )}

                          {/* Business Step 3: Domain Onboarding Check */}
                          {currentStepObj.screenType === 'business_step3' && (
                            <div className="space-y-3">
                              <div className="text-center space-y-1 pb-1">
                                <h4 className="text-sm font-extrabold text-slate-900">Domain Onboarding Wizard</h4>
                                <p className="text-[11px] text-slate-500">acme-enterprises.com DNS Configuration</p>
                              </div>

                              <div className="space-y-2 text-xs">
                                <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                                  <div>
                                    <span className="font-bold text-slate-800 block">MX Record (Mail Routing)</span>
                                    <span className="text-[10px] text-slate-400 font-mono">mx1.bnxmail.com (Pri: 10)</span>
                                  </div>
                                  <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Verified</span>
                                </div>

                                <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                                  <div>
                                    <span className="font-bold text-slate-800 block">SPF Protection (TXT)</span>
                                    <span className="text-[10px] text-slate-400 font-mono">v=spf1 include:_spf.bnxmail.com</span>
                                  </div>
                                  <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Verified</span>
                                </div>

                                <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                                  <div>
                                    <span className="font-bold text-slate-800 block">DKIM Cryptographic Key</span>
                                    <span className="text-[10px] text-slate-400 font-mono">2048-bit RSA Active</span>
                                  </div>
                                  <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Enabled</span>
                                </div>
                              </div>

                              <p className="text-[10px] text-center text-slate-400 pt-1">
                                Automatically checked during first login (`onboarded === false`).
                              </p>
                            </div>
                          )}

                          {/* Business Step 4: All Inbox & Admin Dashboard */}
                          {currentStepObj.screenType === 'business_step4' && (
                            <div className="space-y-3">
                              <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-between text-xs">
                                <div>
                                  <span className="font-bold text-indigo-900 block">All Inbox Mode Active</span>
                                  <span className="text-[10px] text-indigo-600">3 Department Mailboxes Unified</span>
                                </div>
                                <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">Master Admin</span>
                              </div>

                              <div className="space-y-1.5 text-xs">
                                <div className="p-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between">
                                  <span className="font-semibold text-slate-800">📥 sales@acme-enterprises.com</span>
                                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">12 msgs</span>
                                </div>
                                <div className="p-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between">
                                  <span className="font-semibold text-slate-800">📥 support@acme-enterprises.com</span>
                                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">8 msgs</span>
                                </div>
                                <div className="p-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between">
                                  <span className="font-semibold text-slate-800">📥 admin@acme-enterprises.com</span>
                                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">3 msgs</span>
                                </div>
                              </div>

                              <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
                                <span>Sub-Account Quota: <strong>5 / 20 Active</strong></span>
                                <span className="text-indigo-600 font-bold hover:underline cursor-pointer">+ Provision User</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Account Type Comparison & Quick Reference Matrix */}
              <div className="max-w-5xl mx-auto pt-8">
                <div className="experience-glass-card rounded-2xl p-6 sm:p-8 bg-white border border-slate-200 shadow-xs">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4 flex items-center space-x-2">
                    <Briefcase className="h-5 w-5 text-[#004AAD]" />
                    <span>Quick Reference: Child Account vs Business Account</span>
                  </h3>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[11px]">
                          <th className="py-2.5 px-3">Feature & Capability</th>
                          <th className="py-2.5 px-3 text-[#004AAD]">Child Account</th>
                          <th className="py-2.5 px-3 text-indigo-700">Business Account</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-2.5 px-3 font-semibold text-slate-800">Credential Format</td>
                          <td className="py-2.5 px-3">user@bnxmail.com or username</td>
                          <td className="py-2.5 px-3">admin@yourcompany.com (Custom Domain)</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-semibold text-slate-800">Landing Location</td>
                          <td className="py-2.5 px-3">Direct to /inbox (Assigned Mailbox)</td>
                          <td className="py-2.5 px-3">/inbox (All Inbox Mode) or /business-onboarding</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-semibold text-slate-800">All Inbox Access</td>
                          <td className="py-2.5 px-3 text-slate-400">Disabled (Personal Scope)</td>
                          <td className="py-2.5 px-3 text-emerald-600 font-bold">Enabled (Unified Enterprise Scope)</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-semibold text-slate-800">User Management</td>
                          <td className="py-2.5 px-3 text-slate-400">None (Managed by Parent)</td>
                          <td className="py-2.5 px-3">Provision & Delete Child Mailboxes</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-semibold text-slate-800">Domain Verification</td>
                          <td className="py-2.5 px-3 text-slate-400">Pre-configured</td>
                          <td className="py-2.5 px-3">Manage DNS MX, SPF & DKIM Records</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

      </section>

      {/* Why BETA Single Sign-On (Benefits Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Enterprise Security Built for Seamless Collaboration
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Learn why BETA combines authentication across all enterprise and recruitment touchpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white/70 border border-slate-200/80 shadow-xs space-y-3">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-[#004AAD] flex items-center justify-center">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Zero Password Fatigue</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Say goodbye to juggling multiple login portals for careers, assessments, and webmail. One identity unlocks your complete BETA experience.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/70 border border-slate-200/80 shadow-xs space-y-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Automated Threat Mitigation</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Continuous session auditing and dynamic token refreshes guard against session hijacking, credential stuffing, and replay attacks.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/70 border border-slate-200/80 shadow-xs space-y-3">
            <div className="h-10 w-10 rounded-xl bg-cyan-50 text-cyan-800 flex items-center justify-center">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Live Application Tracking</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Applied for an opening? Log in with your application email to see upcoming interview slots, recruiter notes, and assessment scores live.
            </p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold mb-3">
            <HelpCircle className="h-3.5 w-3.5 text-[#004AAD]" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Clear answers to common questions regarding account authentication and login verification.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white/80 border border-slate-200/80 shadow-xs overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between space-x-4 cursor-pointer border-none bg-transparent"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900">{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 shrink-0 transform transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#004AAD]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Action CTA Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10">
        <div className="rounded-3xl bg-gradient-to-r from-[#004AAD] via-[#003882] to-[#0A3161] p-8 sm:p-12 text-white text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            Ready to Experience the BETA Ecosystem?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Sign in now to access your personalized candidate dashboard, job applications, assessments, and corporate collaboration tools.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={handleStartSignIn}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-[#004AAD] hover:bg-blue-50 text-sm font-extrabold transition shadow-lg flex items-center justify-center space-x-2 cursor-pointer border-none"
            >
              <LogIn className="h-4 w-4" />
              <span>{user ? 'Open Dashboard' : 'Proceed to Sign In'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <Link
              to="/careers"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-bold transition flex items-center justify-center space-x-2"
            >
              <span>Explore Career Openings</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
