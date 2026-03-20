
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Sparkles, Zap, Shield, Users } from "lucide-react";

const Welcome = () => {
  const features = [
    {
      icon: Zap,
      title: "极速体验",
      description: "基于最新技术栈构建，享受流畅的交互体验",
    },
    {
      icon: Shield,
      title: "安全可靠",
      description: "企业级安全标准，保护您的数据安全",
    },
    {
      icon: Users,
      title: "团队协作",
      description: "强大的协作功能，让团队沟通更高效",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* 英雄区域 */}
      <section className="relative overflow-hidden">
        {/* 装饰性背景元素 */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <div className="text-center space-y-8">
            {/* 徽章 */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              <span>欢迎使用我们的平台</span>
            </div>

            {/* 主标题 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
              开启您的
              <span className="block text-primary">精彩旅程</span>
            </h1>

            {/* 副标题 */}
            <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground">
              我们为您提供一站式解决方案，帮助您快速构建、部署和管理您的项目。
              立即开始，体验前所未有的效率提升。
            </p>

            {/* 行动按钮 */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="w-full sm:w-auto text-base px-8">
                立即开始
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8">
                了解更多
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 功能特性区域 */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              为什么选择我们
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              我们专注于提供最佳的用户体验和最强大的功能
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50"
              >
                <CardHeader className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="py-8 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2024 欢迎页面。保留所有权利.</p>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;
