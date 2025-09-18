import React, { useState } from 'react';
import { Header } from './MascotCreationHeader';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ImageIcon, RefreshCw, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export const BrandInfoPage: React.FC = () => {
  const navigate = useNavigate();
  const [description, setDescription] = useState('');
  const [currentIndustries, setCurrentIndustries] = useState<Array<{name: string; description: string}>>([]);
  
  // 问卷进度：假设总共4步，当前在第3步
  const currentStep = 3;
  const totalSteps = 4;
  const progressPercentage = (currentStep / totalSteps) * 100;
  
  const allIndustries = [
    { name: '展会吉祥物', description: '我们是一家专业的展会服务公司，致力于为各类展览会、博览会和商业活动提供全方位的策划和执行服务。我们拥有丰富的展会经验和专业的团队，能够为客户打造独特而富有吸引力的展会体验。' },
    { name: '咖啡店', description: '我们是一家精品咖啡店，专注于为顾客提供高品质的咖啡体验。我们精选来自世界各地的优质咖啡豆，通过专业的烘焙工艺和精湛的冲泡技术，为每一位客人呈现香醇浓郁的咖啡。店内环境温馨舒适，是朋友聚会、商务洽谈的理想场所。' },
    { name: '连锁饭店', description: '我们是一家知名的连锁餐饮品牌，在全国多个城市拥有分店。我们致力于为顾客提供美味健康的餐饮服务，严格把控食材质量，注重营养搭配。我们的菜品融合了传统风味与现代烹饪技艺，为不同年龄层的顾客带来满意的用餐体验。' },
    { name: '体育赛事', description: '我们是一家专业的体育赛事组织机构，专门策划和举办各类体育竞技活动。我们拥有丰富的赛事组织经验和完善的服务体系，能够为运动员和观众提供精彩的体育赛事体验。我们致力于推广体育文化，促进全民健身事业的发展。' },
    { name: '科技公司', description: '我们是一家创新的科技公司，专注于人工智能、大数据和云计算领域的技术研发。我们拥有一支由顶尖工程师和科学家组成的研发团队，致力于为企业客户提供前沿的技术解决方案，助力数字化转型。' },
    { name: '教育培训', description: '我们是一家专业的教育培训机构，提供从幼儿教育到成人职业培训的全方位教育服务。我们拥有优秀的师资团队和先进的教学理念，致力于培养学生的综合素质和实践能力，为社会培养优秀人才。' },
    { name: '医疗健康', description: '我们是一家现代化的医疗健康机构，拥有先进的医疗设备和专业的医护团队。我们致力于为患者提供优质的医疗服务，涵盖预防、诊断、治疗和康复的全过程，守护每一位患者的健康。' },
    { name: '金融服务', description: '我们是一家专业的金融服务机构，为个人和企业客户提供全方位的金融解决方案。我们的服务包括投资理财、风险管理、财务规划等，致力于为客户创造价值，实现财富增长。' },
    { name: '房地产', description: '我们是一家知名的房地产开发企业，专注于住宅、商业和工业地产的开发建设。我们秉承品质第一的原则，为客户打造高品质的居住和办公环境，推动城市建设和发展。' },
    { name: '旅游服务', description: '我们是一家专业的旅游服务公司，提供国内外旅游产品设计和服务。我们拥有丰富的旅游资源和专业的服务团队，致力于为游客创造难忘的旅行体验，探索世界的美好。' },
    { name: '美容美发', description: '我们是一家时尚的美容美发沙龙，提供专业的美发造型、护肤美容和美甲服务。我们的设计师拥有丰富的经验和创新的理念，致力于为每一位顾客打造最适合的形象和风格。' },
    { name: '健身中心', description: '我们是一家现代化的健身中心，配备先进的健身器材和专业的教练团队。我们提供多样化的健身课程和个性化的训练方案，帮助会员达到理想的身体状态，享受健康的生活方式。' },
    { name: '宠物服务', description: '我们是一家专业的宠物服务机构，提供宠物美容、寄养、训练和医疗等全方位服务。我们的团队由经验丰富的宠物专家组成，致力于为宠物提供最优质的照护，让主人放心。' },
    { name: '婚庆策划', description: '我们是一家专业的婚庆策划公司，为新人提供从婚礼策划到现场执行的一站式服务。我们拥有创意的设计团队和丰富的执行经验，致力于为每一对新人打造独一无二的梦想婚礼。' },
    { name: '儿童乐园', description: '我们是一家专业的儿童娱乐机构，为孩子们提供安全、有趣的游乐环境。我们的设施丰富多样，活动寓教于乐，致力于促进儿童的身心健康发展，让孩子们在快乐中成长。' },
    { name: '汽车服务', description: '我们是一家专业的汽车服务连锁机构，提供汽车维修、保养、美容和改装等全方位服务。我们拥有先进的设备和专业的技师团队，致力于为车主提供优质、便捷的汽车服务体验。' },
    { name: '摄影工作室', description: '我们是一家专业的摄影工作室，专注于婚纱摄影、人像摄影和商业摄影服务。我们的摄影师拥有丰富的创作经验和独特的艺术视角，致力于为客户留下最美好的瞬间和回忆。' },
    { name: '花店花艺', description: '我们是一家精致的花店，提供鲜花销售、花艺设计和活动布置服务。我们精选新鲜优质的花材，通过专业的花艺技巧，为客户打造美丽的花艺作品，传递温馨和美好。' },
    { name: '书店咖啡', description: '我们是一家独特的书店咖啡馆，融合了阅读和咖啡文化。我们精心挑选优质图书和咖啡豆，为爱书人和咖啡爱好者提供一个安静舒适的文化空间，享受阅读和品咖啡的美好时光。' },
    { name: '瑜伽工作室', description: '我们是一家专业的瑜伽工作室，提供多种风格的瑜伽课程和私教服务。我们的老师具备专业资质和丰富教学经验，致力于帮助学员改善身体柔韧性，提升身心健康水平。' },
    { name: '烘焙店', description: '我们是一家精品烘焙店，专注于制作新鲜美味的面包、蛋糕和甜点。我们选用优质原材料，坚持手工制作，为顾客提供健康美味的烘焙产品，让每一口都充满幸福的味道。' },
    { name: '珠宝首饰', description: '我们是一家高端珠宝首饰品牌，专注于设计和制作精美的珠宝饰品。我们选用优质宝石和贵金属，结合精湛的工艺技术，为客户打造独特而优雅的珠宝作品，彰显个人品味。' },
    { name: '家居装饰', description: '我们是一家专业的家居装饰公司，提供室内设计、装修施工和软装搭配等全方位服务。我们的设计师拥有丰富的经验和创新的理念，致力于为客户打造温馨舒适的居住空间。' },
    { name: '电子商务', description: '我们是一家创新的电子商务平台，致力于为消费者提供便捷的在线购物体验。我们拥有丰富的产品资源和完善的物流体系，通过技术创新不断优化用户体验，引领数字化购物新时代。' },
    { name: '农业科技', description: '我们是一家现代农业科技公司，专注于智慧农业技术的研发和应用。我们通过物联网、大数据等技术手段，为农业生产提供科学的解决方案，推动农业现代化和可持续发展。' },
    { name: '环保回收', description: '我们是一家专业的环保回收企业，致力于废物回收利用和环境保护事业。我们通过先进的处理技术将废物转化为有价值的资源，为建设绿色地球贡献力量，推动循环经济发展。' },
    { name: '物流运输', description: '我们是一家专业的物流运输公司，提供国内外货物运输、仓储配送等综合物流服务。我们拥有完善的运输网络和先进的管理系统，致力于为客户提供高效、安全的物流解决方案。' },
    { name: '广告传媒', description: '我们是一家创意广告传媒公司，专注于品牌策划、广告制作和媒体推广服务。我们拥有富有创意的设计团队和丰富的行业经验，致力于为客户打造有影响力的品牌形象和营销方案。' },
    { name: '互联网应用', description: '我们是一家专注于移动互联网应用开发的科技公司，致力于为用户提供便捷实用的手机应用。我们的产品涵盖社交、娱乐、工具等多个领域，通过技术创新改善用户的数字生活体验。' },
    { name: '音乐培训', description: '我们是一家专业的音乐培训机构，提供钢琴、吉他、声乐等多种乐器和音乐理论的教学服务。我们的老师均具备专业音乐背景，致力于培养学生的音乐素养，传播音乐文化的美好。' },
    { name: '舞蹈学校', description: '我们是一家专业的舞蹈培训学校，开设芭蕾、现代舞、民族舞等多种舞蹈课程。我们拥有优秀的师资力量和专业的教学环境，致力于培养学生的舞蹈技巧和艺术表现力。' },
    { name: '语言培训', description: '我们是一家专业的语言培训机构，提供英语、日语、韩语等多语种的培训课程。我们采用互动式教学方法，拥有经验丰富的外教团队，致力于提高学员的语言交流能力。' },
    { name: '艺术画廊', description: '我们是一家专业的艺术画廊，致力于推广当代艺术和传统文化。我们定期举办艺术展览、文化沙龙等活动，为艺术家提供展示平台，为艺术爱好者创造欣赏和交流的空间。' },
    { name: '心理咨询', description: '我们是一家专业的心理咨询机构，提供个人心理咨询、家庭治疗和企业心理服务。我们的咨询师具备专业资质和丰富经验，致力于帮助客户解决心理困扰，提升生活质量和幸福感。' },
    { name: '法律服务', description: '我们是一家专业的律师事务所，为个人和企业客户提供全方位的法律服务。我们的律师团队经验丰富、专业精通，致力于维护客户的合法权益，提供优质的法律解决方案。' },
    { name: '会计服务', description: '我们是一家专业的会计服务公司，为企业提供财务管理、税务筹划和审计等服务。我们拥有专业的会计师团队和完善的服务体系，致力于帮助企业规范财务管理，提高经营效率。' },
    { name: '设计工作室', description: '我们是一家创意设计工作室，专注于品牌设计、包装设计和网页设计等视觉传达服务。我们的设计师富有创意和专业技能，致力于为客户打造独特而有影响力的视觉形象。' },
    { name: '影视制作', description: '我们是一家专业的影视制作公司，提供企业宣传片、广告片和纪录片等影视内容制作服务。我们拥有先进的拍摄设备和专业的制作团队，致力于为客户创作高质量的影视作品。' },
    { name: '游戏开发', description: '我们是一家创新的游戏开发公司，专注于手机游戏和电脑游戏的开发制作。我们拥有富有创意的开发团队和先进的技术实力，致力于为玩家提供有趣、创新的游戏体验。' },
    { name: '电器维修', description: '我们是一家专业的电器维修服务公司，提供家用电器、办公设备的维修和保养服务。我们的技师经验丰富、技术精湛，致力于为客户提供快速、可靠的维修服务，延长设备使用寿命。' },
    { name: '清洁服务', description: '我们是一家专业的清洁服务公司，提供家庭保洁、办公室清洁和工业清洁等服务。我们拥有专业的清洁设备和训练有素的员工队伍，致力于为客户创造干净、舒适的环境。' },
    { name: '安保服务', description: '我们是一家专业的安保服务公司，提供人身保护、财产安全和活动安保等服务。我们的安保人员训练有素、责任心强，致力于为客户提供全方位的安全保障服务。' },
    { name: '快递配送', description: '我们是一家专业的快递配送公司，提供同城配送、跨城运输和国际快递等服务。我们拥有高效的配送网络和先进的跟踪系统，致力于为客户提供快速、安全的配送服务。' },
    { name: '租赁服务', description: '我们是一家综合性租赁服务公司，提供设备租赁、车辆租赁和场地租赁等服务。我们拥有丰富的租赁资源和灵活的服务方案，致力于为客户提供经济实用的租赁解决方案。' },
    { name: '翻译服务', description: '我们是一家专业的翻译服务公司，提供文档翻译、同声传译和本地化服务。我们的译员具备专业资质和丰富经验，致力于为客户提供准确、及时的语言服务，促进跨文化交流。' },
    { name: '活动策划', description: '我们是一家专业的活动策划公司，专注于企业年会、产品发布会和庆典活动的策划执行。我们拥有丰富的活动经验和创意的策划团队，致力于为客户打造成功、难忘的活动体验。' },
    { name: '网络营销', description: '我们是一家专业的网络营销公司，提供搜索引擎优化、社交媒体营销和内容营销等服务。我们拥有专业的营销团队和丰富的推广经验，致力于帮助客户提升品牌知名度和销售业绩。' },
    { name: '数据分析', description: '我们是一家专业的数据分析公司，为企业提供数据挖掘、商业智能和决策支持等服务。我们拥有先进的分析工具和专业的数据科学家团队，致力于帮助客户从数据中获得商业洞察。' },
    { name: '云计算服务', description: '我们是一家专业的云计算服务提供商，为企业提供云存储、云计算和云安全等服务。我们拥有可靠的基础设施和专业的技术团队，致力于帮助企业实现数字化转型和降低IT成本。' },
    { name: '人力资源', description: '我们是一家专业的人力资源服务公司，提供招聘、培训和人事代理等服务。我们拥有丰富的人才资源和专业的HR团队，致力于为企业和求职者搭建高效的人才对接平台。' },
    { name: '投资咨询', description: '我们是一家专业的投资咨询公司，为个人和机构投资者提供投资建议和资产管理服务。我们拥有资深的投资专家和完善的风控体系，致力于为客户实现稳健的投资回报。' }
  ];

  // 初始化时随机选择5个行业
  React.useEffect(() => {
    getRandomIndustries();
  }, []);

  const getRandomIndustries = () => {
    const shuffled = [...allIndustries].sort(() => 0.5 - Math.random());
    setCurrentIndustries(shuffled.slice(0, 5));
  };

  const handleSkip = () => {
    // Skip goes to industry selection
    navigate('/industry-selection');
  };

  const handleContinue = () => {
    // Continue skips industry selection and goes to mascot generator
    navigate('/mascot-generator');
  };

  const handleUpdateImage = () => {
    toast.info('Update image functionality coming soon...');
  };

  const handleIndustryClick = (industry: { name: string; description: string }) => {
    setDescription(industry.description);
    // 可以选择是否也要高亮选中的标签
  };

  const handleRefreshIndustries = () => {
    getRandomIndustries();
    toast.success('已刷新建议列表');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header progress={progressPercentage} />
      
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="mb-16 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-black mb-4">
              Enter your brand/company info
            </h1>
            <p className="text-gray-600 text-lg">
              Knowing your industry will help us pick symbols, colors, and more.
            </p>
          </div>
          {description.trim() ? (
            <button
              onClick={handleContinue}
              className="px-6 py-2 rounded-full text-base font-medium transition-colors flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSkip}
              className="px-6 py-2 rounded-full text-base font-medium transition-colors flex items-center gap-2 bg-white border border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              Skip
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
        
        {/* Form Section */}
        <div className="space-y-8">
          {/* Description Textarea */}
          <div className="space-y-4">
            <div className="relative">
              <Textarea
                placeholder="A brief introduction of what the brand/company does"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[200px] resize-none border-gray-200 rounded-xl p-4 text-gray-700 placeholder:text-gray-400"
                maxLength={500}
              />
              
              {/* Update Image Button */}
              <Button
                variant="outline"
                size="sm"
                className="absolute bottom-4 left-4 text-gray-600 border-gray-300"
                onClick={handleUpdateImage}
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                Update Image
              </Button>
              
              {/* Character Count */}
              <div className="absolute bottom-4 right-4 text-sm text-gray-400">
                {description.length}/500
              </div>
            </div>
          </div>
          
          {/* Industry Tags */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">Industry Tags</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefreshIndustries}
                className="text-gray-600 hover:text-gray-900"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {currentIndustries.map((industry) => (
                <Button
                  key={industry.name}
                  variant="outline"
                  size="sm"
                  onClick={() => handleIndustryClick(industry)}
                  className="rounded-full border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-blue-400 hover:text-blue-600 transition-colors"
                >
                  {industry.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};