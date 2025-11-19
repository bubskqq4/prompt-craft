# Prompt Builder App

A modern Next.js application for building, managing, and executing AI prompts with visual tools. Built with Clerk authentication, Supabase backend, and a beautiful UI powered by Tailwind CSS and shadcn/ui.

## Features

### MVP Features
- **Visual Prompt Builder**: Create prompts with an intuitive interface
- **Clerk Authentication**: Secure user authentication and session management
- **Supabase Backend**: Robust PostgreSQL database with real-time capabilities
- **Custom API Endpoints**: RESTful API for all operations
- **Variable Management**: Dynamic variables in prompts
- **Plan Management**: Free, Pro, and Enterprise tiers
- **Usage Tracking**: Comprehensive tracking of all user actions

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Authentication**: Clerk
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS, shadcn/ui components
- **State Management**: Zustand
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Clerk account ([clerk.com](https://clerk.com))
- A Supabase project ([supabase.com](https://supabase.com))

### Installation

1. **Clone the repository**
   ```bash
   cd c:\Users\EthFR\Documents\erqwer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env.local`:
   ```bash
   copy .env.example .env.local
   ```

   Fill in your credentials:
   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Set up Supabase Database**

   Run the following SQL in your Supabase SQL Editor:

   ```sql
   -- Create prompts table
   CREATE TABLE prompts (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id TEXT NOT NULL,
     title TEXT NOT NULL,
     content TEXT NOT NULL,
     variables JSONB DEFAULT '{}'::jsonb,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create user_plans table
   CREATE TABLE user_plans (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id TEXT NOT NULL UNIQUE,
     plan_type TEXT NOT NULL CHECK (plan_type IN ('free', 'pro', 'enterprise')),
     prompts_limit INTEGER NOT NULL,
     api_calls_limit INTEGER NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create usage_tracking table
   CREATE TABLE usage_tracking (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id TEXT NOT NULL,
     prompt_id UUID REFERENCES prompts(id) ON DELETE CASCADE,
     action_type TEXT NOT NULL CHECK (action_type IN ('prompt_created', 'prompt_executed', 'api_call')),
     metadata JSONB DEFAULT '{}'::jsonb,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create indexes for better performance
   CREATE INDEX idx_prompts_user_id ON prompts(user_id);
   CREATE INDEX idx_user_plans_user_id ON user_plans(user_id);
   CREATE INDEX idx_usage_tracking_user_id ON usage_tracking(user_id);
   CREATE INDEX idx_usage_tracking_created_at ON usage_tracking(created_at);

   -- Enable Row Level Security (RLS)
   ALTER TABLE prompts ENABLE ROW LEVEL SECURITY;
   ALTER TABLE user_plans ENABLE ROW LEVEL SECURITY;
   ALTER TABLE usage_tracking ENABLE ROW LEVEL SECURITY;

   -- Create policies (Note: In production, you should use Clerk's user_id for RLS)
   -- For now, we'll use service role key which bypasses RLS
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   │   ├── plans/        # Plan management endpoints
│   │   ├── prompts/      # Prompt CRUD endpoints
│   │   │   └── execute/  # Prompt execution endpoint
│   │   └── usage/        # Usage tracking endpoints
│   ├── dashboard/        # Dashboard pages
│   ├── layout.tsx        # Root layout with Clerk provider
│   ├── page.tsx          # Landing page
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # shadcn/ui components
│   └── prompt-builder.tsx # Main prompt builder component
├── lib/
│   ├── supabase.ts       # Supabase client and types
│   ├── store.ts          # Zustand state management
│   └── utils.ts          # Utility functions
├── middleware.ts         # Clerk authentication middleware
└── package.json
```

## API Endpoints

### Prompts
- `GET /api/prompts` - Get all prompts for the authenticated user
- `POST /api/prompts` - Create a new prompt
- `POST /api/prompts/execute` - Execute a prompt with variables

### Plans
- `GET /api/plans` - Get user's current plan
- `PUT /api/plans` - Update user's plan

### Usage
- `GET /api/usage?days=30` - Get usage statistics

## Features in Detail

### Visual Prompt Builder
- Create prompts with a rich text editor
- Add dynamic variables with different types (text, number, select)
- Real-time preview of prompts
- Save and execute prompts

### Plan Management
- **Free Plan**: 10 prompts, 100 API calls/day
- **Pro Plan**: 100 prompts, 1000 API calls/day
- **Enterprise Plan**: Unlimited prompts and API calls

### Usage Tracking
- Track prompt creation
- Track prompt execution
- Track API calls
- Daily and historical statistics

## Development

### Build for production
```bash
npm run build
```

### Start production server
```bash
npm start
```

### Lint code
```bash
npm run lint
```

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## Security Considerations

1. **Environment Variables**: Never commit `.env.local` to version control
2. **API Keys**: Use Clerk's middleware to protect API routes
3. **Supabase RLS**: Implement Row Level Security policies for production
4. **Rate Limiting**: Consider adding rate limiting to API endpoints

## Future Enhancements

- Prompt templates library
- Collaboration features
- Advanced analytics dashboard
- Prompt versioning
- Export/import functionality
- AI model integration
- Prompt marketplace

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions:
- Create an issue on GitHub
- Check the documentation
- Review the code comments

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [Clerk](https://clerk.com/)
- [Supabase](https://supabase.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
