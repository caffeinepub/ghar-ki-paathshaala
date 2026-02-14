import { Card, CardContent } from '../components/ui/card';
import { Shield, Users, CheckCircle, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">About GHAR KI PAATHSHAALA</h1>
          <p className="text-lg text-muted-foreground">
            Building a trusted education marketplace for Indian families
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-muted-foreground">
            GHAR KI PAATHSHAALA is dedicated to connecting families with qualified, verified tutors across India. 
            We believe that every child deserves access to quality education, and every tutor deserves a platform 
            to share their knowledge and grow their teaching practice.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardContent className="pt-6">
              <Shield className="h-10 w-10 text-saffron mb-4" />
              <h3 className="text-xl font-semibold mb-2">Verified Tutors</h3>
              <p className="text-muted-foreground">
                Every tutor on our platform goes through a rigorous verification process. We check credentials, 
                experience, and conduct background verification to ensure the safety and quality of education for your children.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <Users className="h-10 w-10 text-navy mb-4" />
              <h3 className="text-xl font-semibold mb-2">Community First</h3>
              <p className="text-muted-foreground">
                We're building a community of learners and educators. Our platform facilitates meaningful connections 
                between families and tutors, fostering long-term educational relationships.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <CheckCircle className="h-10 w-10 text-saffron mb-4" />
              <h3 className="text-xl font-semibold mb-2">Quality Assurance</h3>
              <p className="text-muted-foreground">
                We maintain high standards for both tutors and the learning experience. Our team actively monitors 
                the platform to ensure quality interactions and resolve any issues promptly.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <Heart className="h-10 w-10 text-navy mb-4" />
              <h3 className="text-xl font-semibold mb-2">Privacy & Safety</h3>
              <p className="text-muted-foreground">
                Your data is stored securely on the Internet Computer blockchain. We use role-based access control 
                to ensure that your information is only accessible to authorized parties.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-br from-saffron/10 to-navy/10">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-bold mb-4 text-center">Our Mission</h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto">
              To make quality education accessible to every household in India by creating a trusted, 
              transparent marketplace that empowers both learners and educators. We envision a future where 
              every home becomes a school, and every qualified educator can reach students who need them.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
