
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

// Adding Ethiopian locations
const ethiopianLocations = [
  { value: "megenagna", label: "Megenagna" },
  { value: "bole", label: "Bole" },
  { value: "mexico", label: "Mexico Square" },
  { value: "arat-kilo", label: "Arat Kilo" },
  { value: "piassa", label: "Piassa" },
  { value: "kality", label: "Kality" },
  { value: "ayat", label: "Ayat" },
  { value: "cmc", label: "CMC" },
  { value: "stadium", label: "Stadium" },
  { value: "jemo", label: "Jemo" },
  { value: "gerji", label: "Gerji" },
  { value: "lideta", label: "Lideta" },
  { value: "shiro-meda", label: "Shiro Meda" },
  { value: "kazanchis", label: "Kazanchis" },
];

const RegistrationForm = () => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [formStep, setFormStep] = useState(0);
  const [startLocation, setStartLocation] = useState("");
  const [destinationLocation, setDestinationLocation] = useState("");
  const [preferredTime, setPreferredTime] = useState("");

  const handleNextStep = () => {
    setFormStep(formStep + 1);
  };

  const handlePreviousStep = () => {
    setFormStep(formStep - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Registration submitted!",
      description: "You have successfully registered for Oheltech",
    });
  };

  // Function to determine if a date should be disabled
  const isDateDisabled = (date: Date) => {
    const day = date.getDate();
    // Only allow 1st, 11th, and 21st days of each month
    return day !== 1 && day !== 11 && day !== 21;
  };

  return (
    <div className="max-w-2xl mx-auto py-12">
      <Card>
        <CardHeader className="bg-sky-700 text-white">
          <CardTitle className="text-2xl">Register for Oheltech</CardTitle>
          <CardDescription className="text-white/90">
            Join our electric bus commuter network across Addis Ababa
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <Tabs value={`step-${formStep}`} className="w-full">
              {/* Personal Information */}
              <TabsContent value="step-0" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Enter your first name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Enter your last name" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Enter your email address" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input id="phoneNumber" placeholder="Enter your phone number (e.g. +251...)" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" placeholder="Create a password" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input id="confirmPassword" type="password" placeholder="Confirm your password" required />
                </div>
              </TabsContent>

              {/* Work & Address Information */}
              <TabsContent value="step-1" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="employer">Employer/Organization</Label>
                  <Input id="employer" placeholder="Enter your employer or organization name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employeeId">Employee ID (Optional)</Label>
                  <Input id="employeeId" placeholder="Enter your employee ID if applicable" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workAddress">Work Address</Label>
                  <Input id="workAddress" placeholder="Enter your work address in Addis Ababa" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="homeAddress">Home Address</Label>
                  <Input id="homeAddress" placeholder="Enter your home address in Addis Ababa" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startLocation">Starting Location</Label>
                    <Select value={startLocation} onValueChange={setStartLocation} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select pickup location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Addis Ababa Locations</SelectLabel>
                          {ethiopianLocations.map((location) => (
                            <SelectItem key={location.value} value={location.value}>
                              {location.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="destinationLocation">Destination Location</Label>
                    <Select value={destinationLocation} onValueChange={setDestinationLocation} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select destination" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Addis Ababa Locations</SelectLabel>
                          {ethiopianLocations.map((location) => (
                            <SelectItem key={location.value} value={location.value}>
                              {location.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preferredTime">Preferred Commute Time</Label>
                  <Select value={preferredTime} onValueChange={setPreferredTime} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select preferred time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Morning Commute</SelectLabel>
                        <SelectItem value="07:00">07:00 - 07:30</SelectItem>
                        <SelectItem value="07:30">07:30 - 08:00</SelectItem>
                        <SelectItem value="08:00">08:00 - 08:30</SelectItem>
                        <SelectItem value="08:30">08:30 - 09:00</SelectItem>
                      </SelectGroup>
                      <SelectGroup>
                        <SelectLabel>Evening Return</SelectLabel>
                        <SelectItem value="17:00">17:00 - 17:30</SelectItem>
                        <SelectItem value="17:30">17:30 - 18:00</SelectItem>
                        <SelectItem value="18:00">18:00 - 18:30</SelectItem>
                        <SelectItem value="18:30">18:30 - 19:00</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              {/* Schedule & Payment */}
              <TabsContent value="step-2" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subscriptionPlan">Subscription Plan</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a plan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic - 1,500 ETB/month</SelectItem>
                      <SelectItem value="premium">Premium - 2,500 ETB/month</SelectItem>
                      <SelectItem value="corporate">Corporate - 3,500 ETB/month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Registration Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Select a start date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        disabled={isDateDisabled}
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                  <p className="text-xs text-gray-500 mt-1">
                    Registration is only available on the 1st, 11th, and 21st of each month
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="telebirr">TeleBirr</SelectItem>
                      <SelectItem value="amole">Amole</SelectItem>
                      <SelectItem value="cbe">CBE Birr</SelectItem>
                      <SelectItem value="cash">Cash Payment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="p-4 rounded-md border border-eco-200 bg-eco-50 flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-eco-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-sm">Your Selected Route</h4>
                    {startLocation && destinationLocation ? (
                      <p className="text-sm text-gray-600 mt-1">
                        From {ethiopianLocations.find(l => l.value === startLocation)?.label || startLocation} to {ethiopianLocations.find(l => l.value === destinationLocation)?.label || destinationLocation}
                        {preferredTime && ` at around ${preferredTime}`}
                      </p>
                    ) : (
                      <p className="text-sm text-gray-600 mt-1">Please select your starting and destination locations</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="terms" className="rounded" required />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the <a href="/terms" className="text-eco-600 hover:underline">Terms of Service</a> and <a href="/privacy" className="text-eco-600 hover:underline">Privacy Policy</a>
                    </Label>
                  </div>
                </div>
              </TabsContent>
              
              <div className="flex justify-between mt-8">
                {formStep > 0 && (
                  <Button type="button" variant="outline" onClick={handlePreviousStep}>
                    Previous
                  </Button>
                )}
                {formStep < 2 ? (
                  <Button type="button" onClick={handleNextStep} className="ml-auto bg-eco-600 hover:bg-eco-700 text-black">
                    Next
                  </Button>
                ) : (
                  <Button type="submit" className="bg-eco-600 hover:bg-eco-700 ml-auto text-black">
                    Complete Registration
                  </Button>
                )}
              </div>
              
              <div className="flex justify-center w-full mt-6 pt-6 border-t">
                <TabsList className="grid grid-cols-3 w-full max-w-md">
                  <TabsTrigger
                    value="step-0"
                    onClick={() => setFormStep(0)}
                    disabled={formStep < 0}
                    className={formStep === 0 ? "bg-eco-600 text-black" : ""}
                  >
                    Personal
                  </TabsTrigger>
                  <TabsTrigger
                    value="step-1"
                    onClick={() => setFormStep(1)}
                    disabled={formStep < 1}
                    className={formStep === 1 ? "bg-eco-600 text-black" : ""}
                  >
                    Address
                  </TabsTrigger>
                  <TabsTrigger
                    value="step-2"
                    onClick={() => setFormStep(2)}
                    disabled={formStep < 2}
                    className={formStep === 2 ? "bg-eco-600 text-black" : ""}
                  >
                    Payment
                  </TabsTrigger>
                </TabsList>
              </div>
            </Tabs>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegistrationForm;
