import React from 'react';
import { Icon } from './Icon';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const E_Section: React.FC<{ title: string, children: React.ReactNode}> = ({ title, children }) => (
    <div>
        <h3 className="font-bold text-green-700 text-lg">{title}</h3>
        <div className="mt-2 space-y-2 border-l-2 border-slate-200 pl-4 text-slate-600">
            {children}
        </div>
    </div>
);

const Tip: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="p-4 bg-slate-50 rounded-lg border border-slate-200/80">
        <h4 className="font-semibold text-green-700">{title}</h4>
        <ul className="mt-2 space-y-2 list-disc list-inside text-slate-600 text-[15px]">
            {children}
        </ul>
    </div>
);


export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800 flex items-center">
            <Icon name="help" className="w-6 h-6 mr-2 text-green-600"/>
            The 5E Model of Instruction Guide
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <Icon name="close" className="w-6 h-6"/>
          </button>
        </div>
        <div className="p-6 space-y-6 text-slate-700">
          <p className="text-base">The 5E Model is an inquiry-based instructional model that helps students build their own understanding from experiences and new ideas. It's a cyclical process, with each stage building on the last. This model is highly effective for CBC as it promotes active, student-centered learning.</p>
          
          <div className="space-y-6">
            <E_Section title="1. Engagement">
                <p><strong>Goal:</strong> To capture students' interest and activate prior knowledge. Teachers pose questions, present a surprising event, or introduce a problem to create curiosity and expose initial misconceptions.</p>
                <p><strong>Teacher's Role:</strong> Acts as a facilitator. Asks "why" questions, presents paradoxes, and encourages students to voice their existing ideas.</p>
                <p><strong>Learner's Activity:</strong> Asks questions (e.g., "What do I already know about this?"), shows interest, and shares initial thoughts.</p>
                <p><strong>CBC Link:</strong> Aligns with the Core Competency of <strong>Communication and Collaboration</strong> as students share ideas.</p>
                <div className="mt-2 pt-2 border-t border-slate-200/60">
                    <p className="text-sm text-slate-500"><strong>Example:</strong> For a lesson on buoyancy, a teacher might show a picture of a massive steel ship floating and a small steel nail sinking. The hook question would be: "Why does the giant, heavy ship float while the tiny, light nail sinks?"</p>
                </div>
            </E_Section>

            <E_Section title="2. Exploration">
                <p><strong>Goal:</strong> To provide students with hands-on, collaborative experiences to explore the concept. This is a student-centered phase where they investigate, manipulate materials, collect data, and test ideas.</p>
                <p><strong>Teacher's Role:</strong> Observes and listens. Provides resources and guiding questions but avoids direct instruction. Encourages "what if" questions.</p>
                <p><strong>Learner's Activity:</strong> Works in groups, conducts experiments, records observations, and discusses findings with peers. This is a "minds-on" and "hands-on" stage.</p>
                <p><strong>CBC Link:</strong> Directly supports <strong>Critical Thinking and Problem Solving</strong> and <strong>Learning to Learn</strong>.</p>
                <div className="mt-2 pt-2 border-t border-slate-200/60">
                    <p className="text-sm text-slate-500"><strong>Example:</strong> Students are given tubs of water and various objects (clay, foil, wood, plastic blocks). They work in groups to predict and test which objects float and which sink. They might be challenged to make a piece of clay float.</p>
                </div>
            </E_Section>

            <E_Section title="3. Explanation">
                <p><strong>Goal:</strong> To help students make sense of their explorations and construct a formal understanding. The teacher introduces vocabulary, definitions, and explanations to connect to what students have already discovered.</p>
                <p><strong>Teacher's Role:</strong> Encourages students to explain their observations in their own words first, then introduces scientific terms. Clarifies concepts using models or demonstrations.</p>
                <p><strong>Learner's Activity:</strong> Explains their findings using evidence from the exploration phase. Listens to others' explanations, revises their own understanding, and starts using formal scientific terms.</p>
                <p><strong>CBC Link:</strong> Focuses on <strong>Communication</strong> and helps build a foundation for <strong>Digital Literacy</strong> if technology is used for research or presentation.</p>
                <div className="mt-2 pt-2 border-t border-slate-200/60">
                    <p className="text-sm text-slate-500"><strong>Example:</strong> The teacher leads a class discussion where students share their findings from the buoyancy test. The teacher then introduces concepts like density, water displacement, and surface tension, directly linking them to the students' observations.</p>
                </div>
            </E_Section>

            <E_Section title="4. Elaboration (Synthesis/Extension)">
                <p><strong>Goal:</strong> To allow students to apply what they've learned to new, real-world situations. This deepens their understanding, extends their skills, and shows they can transfer knowledge.</p>
                <p><strong>Teacher's Role:</strong> Challenges students with new problems. Acts as a consultant and provides feedback. Asks questions that encourage deeper thinking.</p>
                <p><strong>Learner's Activity:</strong> Applies new knowledge to solve a problem. Creates projects, designs experiments, or makes connections to other concepts.</p>
                <p><strong>CBC Link:</strong> Promotes <strong>Creativity and Imagination</strong> and <strong>Self-Efficacy</strong>.</p>
                <div className="mt-2 pt-2 border-t border-slate-200/60">
                    <p className="text-sm text-slate-500"><strong>Example:</strong> Students are challenged to design and build a boat out of a limited set of materials (e.g., one sheet of aluminum foil, 5 straws) that can hold the maximum number of coins before sinking.</p>
                </div>
            </E_Section>

            <E_Section title="5. Evaluation">
                <p><strong>Goal:</strong> To assess students' understanding and skills. This is a continuous process that occurs throughout all stages, not just at the end. It includes both self-assessment and teacher assessment.</p>
                <p><strong>Teacher's Role:</strong> Observes students as they work. Uses rubrics, checklists, and questioning to gauge understanding. Assesses thinking processes, not just final answers.</p>
                <p><strong>Learner's Activity:</strong> Answers open-ended questions using evidence. Demonstrates understanding through a final project or presentation. Assesses their own learning and reflects on the process.</p>
                <p><strong>CBC Link:</strong> This stage embodies <strong>Learning to Learn</strong>, as students reflect on their progress and understanding.</p>
                <div className="mt-2 pt-2 border-t border-slate-200/60">
                    <p className="text-sm text-slate-500"><strong>Example:</strong> The teacher observes the boat-building process (Elaboration) to see if students are applying the concepts of displacement and shape. For a final assessment, students might write a short lab report explaining why their boat design was successful or not, using the vocabulary learned in the Explanation stage.</p>
                </div>
            </E_Section>
          </div>
          
          <div className="pt-6 mt-6 border-t border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 flex items-center mb-4">
                <Icon name="generate" className="w-6 h-6 mr-2 text-green-600"/>
                Teaching Tips for the 5E Model
            </h3>
            <p className="mb-6 text-slate-600">Pro-tips to maximize the effectiveness of each stage.</p>
            <div className="space-y-4">
                <Tip title="Engagement Tips">
                    <li><strong>Use K-W-L Charts:</strong> What I <strong>K</strong>now, What I <strong>W</strong>ant to know, What I have <strong>L</strong>earned. Start the first two columns here.</li>
                    <li><strong>Keep it Brief:</strong> The goal is to hook them, not to teach. This phase should be short and snappy.</li>
                    <li><strong>Accept All Ideas:</strong> Don't correct misconceptions yet. The goal is to see what students are thinking. Correcting too early can shut down participation.</li>
                </Tip>
                <Tip title="Exploration Tips">
                    <li><strong>Set Clear Boundaries:</strong> While it's student-led, provide clear (but minimal) instructions and safety guidelines.</li>
                    <li><strong>Circulate and Listen:</strong> Your primary role is to be a "guide on the side." Listen to their conversations—it's a rich source of formative assessment data.</li>
                    <li><strong>Embrace "Productive Struggle":</strong> Don't jump in to solve problems for students immediately. Let them grapple with challenges. It's where the deepest learning happens.</li>
                </Tip>
                <Tip title="Explanation Tips">
                    <li><strong>Student-First Explanations:</strong> Always ask students to share their findings <em>before</em> you provide the formal explanation. This values their discovery process.</li>
                    <li><strong>Use Analogies and Models:</strong> Connect abstract scientific concepts to things students already understand.</li>
                    <li><strong>Co-create Definitions:</strong> Work with students to build definitions for the new vocabulary terms based on their exploration.</li>
                </Tip>
                <Tip title="Elaboration Tips">
                    <li><strong>Vary the Application:</strong> Provide different scenarios or problems that require them to apply the concept in slightly different ways.</li>
                    <li><strong>Connect to Other Subjects:</strong> How does this science concept apply in math, social studies, or art?</li>
                    <li><strong>Introduce a "Challenge" level:</strong> For students who grasp the concept quickly, have an advanced problem ready to push their thinking further.</li>
                </Tip>
                <Tip title="Evaluation Tips">
                    <li><strong>Use a Variety of Methods:</strong> Don't just rely on a final quiz. Use exit tickets, observations, project rubrics, presentations, and self-reflections.</li>
                    <li><strong>Assess the Process, Not Just the Product:</strong> How did they work together? How did they approach the problem? These process skills are central to CBC.</li>
                    <li><strong>Return to the K-W-L Chart:</strong> Have students fill out the "What I have Learned" column. It's a powerful tool for metacognition and helps them see their own growth.</li>
                </Tip>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200">
             <p className="text-sm text-slate-600">This structured approach ensures that learning is not just about memorizing facts, but about experiencing, understanding, and applying concepts in a meaningful way.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
