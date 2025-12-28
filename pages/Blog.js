import Head from "next/head";
import React from "react";
import { UserLayout } from "../layouts/user-layout";
import Link from "next/link";
import { useRouter } from "next/router";

function Blog() {
  const router = useRouter();
  
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Virtual Try-On Technology: Revolutionizing Shopping Our Lives",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      category: "Technology",
      author: "Virtual Try Content Team",
      date: "May 15, 2023",
      description: "Virtual try-on technology is revolutionizing the eyewear industry by allowing customers to see how glasses look on their face before making a purchase. This augmented reality solution increases customer confidence and reduces return rates significantly."
    },
    {
      id: 2,
      title: "Unplanned Adventures: How Digital Technology Transformed My Travel",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      category: "Technology",
      author: "Virtual Try Content Team",
      date: "June 3, 2023",
      description: "From virtual try-on experiences for travel gear to AR navigation tools, digital technology is transforming how we prepare for and experience travel. Our virtual try-on solutions help travelers choose the right eyewear for their adventures."
    },
    {
      id: 3,
      title: "From Business to Fashion: My Journey to Culture and Technology",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      category: "Fashion",
      author: "Virtual Try Content Team",
      date: "July 22, 2023",
      description: "The intersection of fashion and technology has created new opportunities for immersive shopping experiences. Virtual try-on technology allows customers to experiment with different eyeglasses styles without visiting a physical store."
    },
    {
      id: 4,
      title: "Smart Homes: How IoT Is Revolutionizing Everyday Living",
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      category: "Technology",
      author: "Virtual Try Content Team",
      date: "August 10, 2023",
      description: "Smart home technology connects with virtual try-on solutions to create a seamless shopping experience. Imagine trying on glasses through your smart mirror while getting ready in the morning - the future of shopping is here."
    },
    {
      id: 5,
      title: "Cybersecurity Basics: Protecting Your Digital Life Safety",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      category: "Technology",
      author: "Virtual Try Content Team",
      date: "September 5, 2023",
      description: "As virtual try-on technology collects facial data to provide accurate fitting, cybersecurity becomes increasingly important. Learn how we protect your privacy while delivering a personalized shopping experience."
    },
    {
      id: 6,
      title: "Navigating Social Media Trends: What Marketers Need to Know in 2023",
      image: "https://images.unsplash.com/photo-1573152958734-1922c188fba3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      category: "Marketing",
      author: "Virtual Try Content Team",
      date: "October 18, 2023",
      description: "Social media is embracing AR filters and virtual try-on technology. Marketers can leverage these tools to let customers try eyewear virtually through social platforms, creating engaging and shareable content."
    },
    {
      id: 7,
      title: "Virtual Try-On: The Future of Eyewear Shopping",
      image: "https://images.unsplash.com/photo-1508243771214-6e95d137426b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80",
      category: "Fashion",
      author: "Virtual Try Content Team",
      date: "November 10, 2023",
      description: "Discover how virtual try-on technology is changing the way people shop for glasses online. Our advanced AR solutions let customers virtually try on frames before purchasing, leading to better decisions and higher satisfaction."
    },
    {
      id: 8,
      title: "Augmented Reality: Transforming Online Shopping Experiences",
      image: "https://images.unsplash.com/photo-1541345023926-55d6e0853f4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80",
      category: "Technology",
      author: "Virtual Try Content Team",
      date: "December 5, 2023",
      description: "Augmented reality is revolutionizing e-commerce by allowing customers to visualize products in their environment before purchasing. Learn how our virtual try-on technology is leading this innovation in the eyewear industry."
    },
    {
      id: 9,
      title: "How AI is Personalizing Your Shopping Experience",
      image: "https://images.unsplash.com/photo-1599658880436-c61792e70672?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80",
      category: "AI",
      author: "Virtual Try Content Team",
      date: "January 15, 2024",
      description: "Artificial intelligence is making online shopping more personalized than ever. See how our AI-powered virtual try-on technology recommends the perfect frames based on your face shape, style preferences, and previous choices."
    }
  ];

  const handleBlogClick = (postId) => {
    // Store the selected blog post in localStorage for access on the detail page
    const selectedPost = blogPosts.find(post => post.id === postId);
    if (selectedPost) {
      localStorage.setItem('selectedBlogPost', JSON.stringify(selectedPost));
      router.push(`/BlogDetail/${postId}`);
    }
  };

  return (
    <div>
      <Head>
        <title>Virtual Try | Blog</title>
        <meta
          name="description"
          content="Read the latest articles and insights about virtual try-on technology and augmented reality in e-commerce."
        />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>

      {/* Blog posts grid */}
      <div className="bg-[#f5f3eb] py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="group cursor-pointer transform transition-all duration-300 hover:-translate-y-2" onClick={() => handleBlogClick(post.id)}>
                <div className="bg-white rounded-lg overflow-hidden mb-3 shadow-md">
                  <div className="h-[220px] bg-cover bg-center bg-no-repeat transform transition-all duration-500 hover:scale-110" 
                       style={{ backgroundImage: `url(${post.image})` }}></div>
                </div>
                
                <div className="px-2">
                  <div className="uppercase text-sm text-[#a6a397] mb-1">{post.category}</div>
                  <h2 className="font-bold text-[18px] mb-1 text-[#464236] group-hover:text-[#8021a3] transition-colors">
                    {post.title}
                  </h2>
                  <div className="text-xs text-[#a6a397]">
                    Written by <span className="underline">{post.author}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Blog.getLayout = (page) => <UserLayout>{page}</UserLayout>;
export default Blog; 