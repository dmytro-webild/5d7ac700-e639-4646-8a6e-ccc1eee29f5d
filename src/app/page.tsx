"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TeamCardSix from '@/components/sections/team/TeamCardSix';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Sparkles, Users, Trophy, Handshake, Newspaper, BookOpen, Linkedin, Twitter, Instagram, Mail } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="small"
      sizing="mediumLargeSizeMediumTitles"
      background="fluid"
      cardStyle="subtle-shadow"
      primaryButtonStyle="flat"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Prix Strategis"
          navItems={[
            { name: "Team", id: "team" },
            { name: "Winners", id: "winners" },
            { name: "Sponsors", id: "sponsors" },
            { name: "Press", id: "press" },
            { name: "Course", id: "course" },
            { name: "Apply", id: "apply" }
          ]}
          button={{
            text: "Découvrir ",            href: "#apply"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Plus qu'un Prix, une Aventure! "
          description="Récompensant chaque année depuis 1993 la meilleure start-up suisse. La cérémonie de clôture de la 32e édition a eu lieu le 1er mai 2025 !"
          background={{ variant: "radial-gradient" }}
          tag="Student Association"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Rediffusion du Prix Strategis 2025", href: "#course" },
            { text: "Apply Now", href: "#apply" }
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="http://img.b2bpic.net/free-photo/colleagues-working-together-while-sitting-cafe_273609-13274.jpg"
          imageAlt="Students collaborating on entrepreneurship projects"
          mediaAnimation="slide-up"
          imagePosition="right"
          fixedMediaHeight={true}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardSix
          title="Rencontrez le Jury du Prix"
          description="Chaque année, un jury composé d’experts dans des domaines variés et de personnalités influentes du monde économique romand se joint aux organisateurs du concours pour évaluer les entreprises participantes du Prix Strategis. "
          tag=""
          tagIcon={Users}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          members={[
            {
              id: "member-1",              name: "Edouard Lambelet ",              role: "President of the Jury, Tech Entrepreneur",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B2dpCFBG3wShpEvvd6GX4SwhI4/uploaded-1773694120226-fsfvbx9t.jpg",              imageAlt: "Alex Johnson, President"
            },
            {
              id: "member-2",              name: "Sarah Chen",              role: "Vice President",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B2dpCFBG3wShpEvvd6GX4SwhI4/uploaded-1773694352461-u8xmtpn0.jpg",              imageAlt: "Sarah Chen, Vice President"
            },
            {
              id: "member-3",              name: "Marcus Rodriguez",              role: "Events Coordinator",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B2dpCFBG3wShpEvvd6GX4SwhI4/uploaded-1773694364306-leoneaku.png",              imageAlt: "Marcus Rodriguez, Events Coordinator"
            },
            {
              id: "member-4",              name: "Emma Williams",              role: "Course Director",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B2dpCFBG3wShpEvvd6GX4SwhI4/uploaded-1773694368342-mcgurmzq.jpg",              imageAlt: "Emma Williams, Course Director"
            }
          ]}
        />
      </div>

      <div id="winners" data-section="winners">
        <TestimonialCardFive
          title="Competition Winners"
          description="Celebrating the innovators and entrepreneurs who have won our annual competition and launched successful ventures."
          tag="Success Stories"
          tagIcon={Trophy}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "winner-1",              name: "StartupX Team",              date: "2024",              title: "AI Solutions for Education",              quote: "The support and mentorship from this association helped us validate our product and raise our first funding round.",              tag: "2024 Winners",              avatarSrc: "http://img.b2bpic.net/free-photo/male-business-executive-giving-speech_107420-63826.jpg",              avatarAlt: "StartupX Team"
            },
            {
              id: "winner-2",              name: "GreenTech Innovators",              date: "2023",              title: "Sustainable Technology",              quote: "Winning this competition gave us credibility and connections we couldn't have found elsewhere. Life-changing.",              tag: "2023 Winners",              avatarSrc: "http://img.b2bpic.net/free-photo/person-holding-golden-trophy_23-2148596874.jpg",              avatarAlt: "GreenTech Innovators"
            },
            {
              id: "winner-3",              name: "FinTech Solutions",              date: "2023",              title: "Payment Technology",              quote: "The resources and network provided were invaluable in scaling our business to multiple markets.",              tag: "2023 Winners",              avatarSrc: "http://img.b2bpic.net/free-photo/pleased-young-bald-call-center-man-holding-looking-winner-cup-putting-hand-belly-isolated-crimson-background_141793-84021.jpg",              avatarAlt: "FinTech Solutions"
            },
            {
              id: "winner-4",              name: "HealthTech Hub",              date: "2022",              title: "Digital Health Platform",              quote: "This association believed in us when we were just an idea. Now we're helping thousands of patients.",              tag: "2022 Winners",              avatarSrc: "http://img.b2bpic.net/free-photo/happy-multiracial-friends-cafe-giving-high-five-meeting-cafe_1163-5150.jpg",              avatarAlt: "HealthTech Hub"
            }
          ]}
        />
      </div>

      <div id="sponsors" data-section="sponsors">
        <SocialProofOne
          title="Our Valued Partners"
          description="We're proud to collaborate with industry leaders who share our vision of supporting entrepreneurship and innovation."
          tag="Sponsors"
          tagIcon={Handshake}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "TechVentures Capital",            "Innovation Labs",            "Business Solutions Inc",            "StartupHub Network",            "Digital Futures Fund",            "Enterprise Partners",            "Growth Accelerators"
          ]}
          logos={[
            "http://img.b2bpic.net/free-vector/social-network-logo-template_1071-54.jpg",            "http://img.b2bpic.net/free-vector/gradient-accounting-logo-template_23-2148863565.jpg",            "http://img.b2bpic.net/free-vector/abstract-classic-blue-business-card-template-design_23-2148444791.jpg",            "http://img.b2bpic.net/free-vector/money-concept-logo-template_23-2147902205.jpg",            "http://img.b2bpic.net/free-vector/flat-design-geometric-pattern-landing-page_23-2149961025.jpg",            "http://img.b2bpic.net/free-psd/marketing-stationery-template_23-2151937049.jpg",            "http://img.b2bpic.net/free-vector/financial-business-center-isometric-composition-poster_1284-17342.jpg"
          ]}
          showCard={true}
          speed={40}
        />
      </div>

      <div id="press" data-section="press">
        <BlogCardThree
          title="Latest News & Press"
          description="Stay updated with recent coverage, announcements, and exciting developments from our student association."
          tag="Press Coverage"
          tagIcon={Newspaper}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          blogs={[
            {
              id: "article-1",              category: "Announcement",              title: "2024 Competition Applications Now Open",              excerpt: "We're thrilled to announce that applications for this year's startup competition are now live. Join us for an exciting journey of innovation and growth.",              imageSrc: "http://img.b2bpic.net/free-photo/seniors-with-newspaper_1098-13891.jpg",              imageAlt: "2024 Competition Announcement",              authorName: "Student Association",              authorAvatar: "http://img.b2bpic.net/free-photo/closeup-handsome-middle-aged-business-leader_1262-4822.jpg",              date: "March 15, 2024"
            },
            {
              id: "article-2",              category: "Feature",              title: "How Our Winners Are Changing The Industry",              excerpt: "A deep dive into how previous years' competition winners are making waves in their respective industries and creating real impact.",              imageSrc: "http://img.b2bpic.net/free-photo/group-people-doing-journalism-interview_23-2149032430.jpg",              imageAlt: "Feature on Competition Winners",              authorName: "Student Association",              authorAvatar: "http://img.b2bpic.net/free-photo/horizontal-portrait-beautiful-fashionable-teenage-girl-with-fair-hair_176532-8114.jpg",              date: "March 10, 2024"
            },
            {
              id: "article-3",              category: "Update",              title: "New Entrepreneurship Course Curriculum Launched",              excerpt: "We're excited to introduce an updated entrepreneurship curriculum designed to equip the next generation of founders with essential business skills.",              imageSrc: "http://img.b2bpic.net/free-photo/person-conducting-interview_23-2149037947.jpg",              imageAlt: "New Course Curriculum",              authorName: "Student Association",              authorAvatar: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-therapy_23-2148928886.jpg",              date: "March 5, 2024"
            }
          ]}
        />
      </div>

      <div id="course" data-section="course">
        <FeatureCardTwentyOne
          title="Entrepreneurship Course"
          description="Comprehensive training program designed to transform your ideas into successful businesses. Learn from industry experts and connect with fellow entrepreneurs."
          tag="Learn & Grow"
          tagIcon={BookOpen}
          tagAnimation="slide-up"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/team-having-meeting-coworking-space-discussing-plans-vision-creating-new-business-solutions-strategy-using-laptop_273609-5527.jpg"
          imageAlt="Entrepreneurship Course"
          accordionItems={[
            {
              id: "module-1",              title: "Module 1: Business Fundamentals",              content: "Master the essentials of business planning, market research, and competitive analysis. Build a solid foundation for your entrepreneurial venture."
            },
            {
              id: "module-2",              title: "Module 2: Product Development",              content: "Learn how to ideate, prototype, and validate your product with real customers. Understand the iterative development process."
            },
            {
              id: "module-3",              title: "Module 3: Financial Planning",              content: "Develop critical financial skills including budgeting, forecasting, and investor pitch preparation for sustainable growth."
            },
            {
              id: "module-4",              title: "Module 4: Marketing & Sales",              content: "Create effective go-to-market strategies and build customer acquisition funnels. Grow your business from day one."
            }
          ]}
          buttons={[
            { text: "Enroll Today", href: "#apply" }
          ]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="apply" data-section="apply">
        <ContactSplitForm
          title="Apply to Our Competition"
          description="Ready to launch your startup? Submit your application and join a community of innovators transforming ideas into reality."
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/women-working-outdoors-close-up_23-2148416455.jpg"
          imageAlt="Application submission for startup competition"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputs={[
            {
              name: "companyName",              type: "text",              placeholder: "Company Name",              required: true
            },
            {
              name: "founderName",              type: "text",              placeholder: "Founder Name",              required: true
            },
            {
              name: "email",              type: "email",              placeholder: "Email Address",              required: true
            },
            {
              name: "phone",              type: "tel",              placeholder: "Phone Number",              required: true
            }
          ]}
          textarea={{
            name: "pitchDescription",            placeholder: "Tell us about your startup idea and why you're passionate about it",            rows: 5,
            required: true
          }}
          buttonText="Submit Application"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Student Association"
          copyrightText="© 2024 Student Association. All rights reserved."
          socialLinks={[
            {
              icon: Linkedin,
              href: "https://linkedin.com",              ariaLabel: "LinkedIn"
            },
            {
              icon: Twitter,
              href: "https://twitter.com",              ariaLabel: "Twitter"
            },
            {
              icon: Instagram,
              href: "https://instagram.com",              ariaLabel: "Instagram"
            },
            {
              icon: Mail,
              href: "mailto:info@studentassociation.com",              ariaLabel: "Email"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}