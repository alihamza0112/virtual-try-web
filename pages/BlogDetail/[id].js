import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Head from "next/head";
import { UserLayout } from "../../layouts/user-layout";
import Link from "next/link";

function BlogDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // Collection of different blog content for each post ID
  const blogContents = {
    1: {
      title: "The Future of Virtual Try-On Technology",
      content: (
        <>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            In today's digital age, online shopping continues to grow rapidly. However, when it comes to buying glasses or sunglasses online, many people hesitate because it's hard to know how a frame will look without physically trying it on. The solution? Virtual Try-On technology — allowing you to try on glasses from the comfort of your home.
          </p>

          <div className="bg-[#f8f5f0] p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-[#464236] mb-4 flex items-center">
              <span className="text-3xl mr-2">🛍️</span>
              Revolutionary Shopping Experience
            </h2>
            <p className="text-gray-700">
              Virtual Try-On tools use your phone or computer camera to overlay different eyeglass frames on your face in real-time. This lets you instantly see how each frame suits your face shape and style — all without stepping into a store.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#8021a3] bg-opacity-10 rounded-lg">
            <h3 className="text-xl font-bold text-[#8021a3] mb-4">Key Technology Benefits</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Real-time visualization of products on your face</li>
              <li>Accurate fit prediction</li>
              <li>Try hundreds of styles in minutes</li>
              <li>Share looks with friends for opinions</li>
              <li>Shop confidently without leaving home</li>
            </ul>
          </div>
        </>
      )
    },
    2: {
      title: "Digital Technology in Modern Travel",
      content: (
        <>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            Technology has completely transformed how we travel. From planning trips to navigating new destinations, digital tools make the entire journey easier and more enjoyable. Virtual try-on technology is now becoming an essential travel companion.
          </p>

          <div className="bg-[#f8f5f0] p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-[#464236] mb-4 flex items-center">
              <span className="text-3xl mr-2">✈️</span>
              Smart Travel Essentials
            </h2>
            <p className="text-gray-700">
              Before embarking on your journey, virtual try-on technology allows you to find the perfect travel glasses for your destination. Whether you need sunglasses for a beach vacation or prescription glasses that match your adventure outfits, you can try them all virtually.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#8021a3] bg-opacity-10 rounded-lg">
            <h3 className="text-xl font-bold text-[#8021a3] mb-4">Travel Tech Benefits</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Try travel-specific glasses before packing</li>
              <li>Find lightweight frames perfect for traveling</li>
              <li>Test sunglasses in simulated destination lighting</li>
              <li>Reduce the need to pack multiple pairs</li>
              <li>Order replacements easily if yours are lost or broken</li>
            </ul>
          </div>
        </>
      )
    },
    3: {
      title: "Fashion Meets Technology",
      content: (
        <>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            The intersection of fashion and technology has created exciting opportunities for creative expression. Virtual try-on technology is bridging the gap between traditional fashion retail and innovative digital experiences, especially in the eyewear industry.
          </p>

          <div className="bg-[#f8f5f0] p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-[#464236] mb-4 flex items-center">
              <span className="text-3xl mr-2">👗</span>
              Style Without Boundaries
            </h2>
            <p className="text-gray-700">
              Fashion has always been about personal expression, but finding your perfect style often required hours of trying on different looks. With virtual try-on technology, you can experiment with countless frames, colors, and styles in minutes, allowing for more creative exploration.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#8021a3] bg-opacity-10 rounded-lg">
            <h3 className="text-xl font-bold text-[#8021a3] mb-4">Fashion Technology Innovations</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Try trending eyewear styles instantly</li>
              <li>Experiment with bold colors and designs</li>
              <li>Match glasses to your existing wardrobe</li>
              <li>Access designer collections from anywhere</li>
              <li>Discover styles you wouldn't normally try in-store</li>
            </ul>
          </div>
        </>
      )
    },
    4: {
      title: "Smart Home Integration with Virtual Try-On",
      content: (
        <>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            Smart home technology is transforming everyday living, creating more convenient and connected experiences. The integration of virtual try-on technology with smart home devices is creating seamless shopping experiences right from your living room.
          </p>

          <div className="bg-[#f8f5f0] p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-[#464236] mb-4 flex items-center">
              <span className="text-3xl mr-2">🏠</span>
              Connected Shopping Experiences
            </h2>
            <p className="text-gray-700">
              Imagine standing in front of your smart mirror, which instantly allows you to try on different eyeglass frames. With voice commands, you can cycle through options, adjust styles, and even place orders - all integrated with your existing smart home setup.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#8021a3] bg-opacity-10 rounded-lg">
            <h3 className="text-xl font-bold text-[#8021a3] mb-4">Smart Home Integration Benefits</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Try glasses on your smart mirror while getting ready</li>
              <li>Use voice assistants to browse and select frames</li>
              <li>Receive notifications when new styles match your preferences</li>
              <li>Automated lighting adjustment to see how glasses look in different settings</li>
              <li>Seamless ordering integrated with your smart home ecosystem</li>
            </ul>
          </div>
        </>
      )
    },
    5: {
      title: "Protecting Your Privacy in Virtual Try-On",
      content: (
        <>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            As virtual try-on technology collects facial data to provide accurate fitting, cybersecurity becomes increasingly important. Understanding how your data is used and protected is crucial for a safe virtual shopping experience.
          </p>

          <div className="bg-[#f8f5f0] p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-[#464236] mb-4 flex items-center">
              <span className="text-3xl mr-2">🔒</span>
              Secure Data Practices
            </h2>
            <p className="text-gray-700">
              At Virtual Try, we implement industry-leading security measures to protect your facial data. Our technology uses facial landmarks rather than storing actual images, and all data is encrypted and never shared with third parties without explicit consent.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#8021a3] bg-opacity-10 rounded-lg">
            <h3 className="text-xl font-bold text-[#8021a3] mb-4">Our Security Commitments</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>End-to-end encryption of all facial data</li>
              <li>Temporary storage with automatic deletion after sessions</li>
              <li>Option to try frames without account creation</li>
              <li>Transparent data policies and usage information</li>
              <li>Regular security audits and compliance with global privacy standards</li>
            </ul>
          </div>
        </>
      )
    },
    6: {
      title: "Social Media and Virtual Try-On Integration",
      content: (
        <>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            Social media platforms are embracing AR filters and virtual try-on technology, creating new opportunities for brands and consumers to connect. The integration of virtual try-on with social media is transforming how eyewear is marketed and purchased.
          </p>

          <div className="bg-[#f8f5f0] p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-[#464236] mb-4 flex items-center">
              <span className="text-3xl mr-2">📱</span>
              Social Shopping Revolution
            </h2>
            <p className="text-gray-700">
              Instagram, Snapchat, and TikTok filters now allow users to virtually try on glasses while scrolling through their feeds. This seamless integration makes shopping social, interactive, and immediately accessible, driving both engagement and conversions.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#8021a3] bg-opacity-10 rounded-lg">
            <h3 className="text-xl font-bold text-[#8021a3] mb-4">Social Media Advantages</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Try on glasses directly in social media apps</li>
              <li>Share your virtual try-on looks with friends</li>
              <li>Get instant feedback from your network</li>
              <li>Seamless purchasing directly from social platforms</li>
              <li>Discover trending styles through influencer partnerships</li>
            </ul>
          </div>
        </>
      )
    },
    7: {
      title: "The Future of Eyewear Shopping",
      content: (
        <>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            Virtual try-on technology is revolutionizing the eyewear industry, providing customers with an immersive shopping experience that bridges the gap between online convenience and in-store confidence.
          </p>

          <div className="bg-[#f8f5f0] p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-[#464236] mb-4 flex items-center">
              <span className="text-3xl mr-2">👓</span>
              Enhanced Shopping Experience
            </h2>
            <p className="text-gray-700">
              Our advanced AR solutions create a photorealistic representation of how glasses will look on your face. The technology adjusts for lighting, angle, and facial dimensions to provide the most accurate preview possible, leading to higher satisfaction and fewer returns.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#8021a3] bg-opacity-10 rounded-lg">
            <h3 className="text-xl font-bold text-[#8021a3] mb-4">Virtual Try-On Advantages</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Try hundreds of frames in minutes</li>
              <li>See glasses from multiple angles</li>
              <li>Filter options based on face shape compatibility</li>
              <li>Compare different styles side-by-side</li>
              <li>Buy with confidence without visiting a store</li>
            </ul>
          </div>
        </>
      )
    },
    8: {
      title: "Augmented Reality Transforming Shopping",
      content: (
        <>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            Augmented reality is creating immersive and interactive shopping experiences that were once the realm of science fiction. The technology is particularly transformative for eyewear, where fit and style are crucial to customer satisfaction.
          </p>

          <div className="bg-[#f8f5f0] p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-[#464236] mb-4 flex items-center">
              <span className="text-3xl mr-2">🔮</span>
              AR Shopping Revolution
            </h2>
            <p className="text-gray-700">
              Our augmented reality platform creates a virtual showroom that adapts to each customer. Using sophisticated 3D modeling and real-time rendering, we provide a shopping experience that's not just convenient but genuinely enjoyable and confidence-building.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#8021a3] bg-opacity-10 rounded-lg">
            <h3 className="text-xl font-bold text-[#8021a3] mb-4">Augmented Reality Features</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Precise facial mapping for accurate fitting</li>
              <li>Real-time rendering of different materials and finishes</li>
              <li>Virtual lighting adjustment to preview glasses in different settings</li>
              <li>Size and dimension visualization</li>
              <li>Integration with prescription information for proper fit</li>
            </ul>
          </div>
        </>
      )
    },
    9: {
      title: "AI-Powered Personalization in Shopping",
      content: (
        <>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            Artificial intelligence is making online shopping more personalized than ever. Our AI-powered virtual try-on technology doesn't just show you how glasses look—it learns your preferences and helps you find the perfect frames for your unique style.
          </p>

          <div className="bg-[#f8f5f0] p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-[#464236] mb-4 flex items-center">
              <span className="text-3xl mr-2">🧠</span>
              Intelligent Style Recommendations
            </h2>
            <p className="text-gray-700">
              Our AI analyzes your face shape, skin tone, and previous preferences to recommend frames that will look best on you. The more you use the platform, the more personalized your recommendations become, creating a truly bespoke shopping experience.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#8021a3] bg-opacity-10 rounded-lg">
            <h3 className="text-xl font-bold text-[#8021a3] mb-4">AI Personalization Benefits</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Face shape analysis for optimal frame selection</li>
              <li>Style preference learning over time</li>
              <li>Personalized recommendations based on past interactions</li>
              <li>Trend prediction for upcoming styles you might like</li>
              <li>Custom fit suggestions based on your facial measurements</li>
            </ul>
          </div>
        </>
      )
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedPost = JSON.parse(localStorage.getItem("selectedBlogPost"));
      if (storedPost) {
        setPost(storedPost);
      } else {
        router.push("/Blog");
      }
      setLoading(false);
    }
  }, [router]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p>Loading...</p></div>;
  if (!post) return <div className="min-h-screen flex items-center justify-center"><p>Post not found</p></div>;

  // Get the appropriate content for this post ID, or use a default if not found
  const currentContent = blogContents[post.id] || {
    title: post.title,
    content: (
      <p className="text-lg leading-relaxed text-gray-700 mb-6">{post.description}</p>
    )
  };

  return (
    <div className="bg-[#f5f3eb] min-h-screen py-12">
      <Head>
        <title>{post.title} | Virtual Try Blog</title>
        <meta name="description" content={post.description} />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>

        <div className="container mx-auto px-4">
        {/* Back to Blog Link */}
          <Link href="/Blog">
          <div className="text-[#8021a3] hover:text-[#6a1b89] mb-8 inline-flex items-center cursor-pointer">
            <span className="mr-2">←</span> Back to Blog
            </div>
          </Link>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Side - Text Content */}
            <div className="flex-1">
              <div className="mb-8">
                <div className="text-sm text-[#8021a3] uppercase font-medium mb-2">{post.category}</div>
                <h1 className="text-4xl font-bold text-[#464236] mb-4">{post.title}</h1>
                <div className="flex items-center text-[#a6a397] text-sm">
                  <span>By {post.author}</span>
                  <span className="mx-2">•</span>
            <span>{post.date}</span>
        </div>
      </div>

              <div className="prose max-w-none">
                {currentContent.content}
                  </div>
                </div>

            {/* Right Side - Image */}
            <div className="md:w-1/3">
              <div className="sticky top-8">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-auto rounded-lg shadow-md object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

BlogDetail.getLayout = (page) => <UserLayout>{page}</UserLayout>;
export default BlogDetail; 